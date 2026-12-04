# Renders de la flauta terminada. Uso:
#   blender -b --factory-startup --python herramientas/render.py
import bpy, bmesh, math, os, random
from mathutils import Vector

SALIDA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "img")
# unidades: 1 = 10 mm. La flauta va en el eje Z, el frente mira a -Y.
LARGO = 54.5
AGUJEROS = [(12.1, 1.1, False), (17.55, 1.1, False), (22.75, 1.0, False), (28.35, 1.1, False), (31.95, 1.1, True)]
NUDOS = [0.9, 2.6, 5.4, 15.0, 25.5, 40.0, 52.2]  # alturas desde el pie

bpy.ops.wm.read_factory_settings(use_empty=True)
escena = bpy.context.scene


def material(nombre, color, rug=0.35, ruido=None, escala=3.0, estirar=(1, 1, 0.08)):
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Roughness"].default_value = rug
    if ruido:
        coord = nt.nodes.new("ShaderNodeTexCoord")
        mapa = nt.nodes.new("ShaderNodeMapping")
        mapa.inputs["Scale"].default_value = estirar
        tex = nt.nodes.new("ShaderNodeTexNoise")
        tex.inputs["Scale"].default_value = escala
        tex.inputs["Detail"].default_value = 8
        rampa = nt.nodes.new("ShaderNodeValToRGB")
        rampa.color_ramp.elements[0].position = 0.35
        rampa.color_ramp.elements[0].color = (*ruido, 1)
        rampa.color_ramp.elements[1].position = 0.65
        rampa.color_ramp.elements[1].color = (*color, 1)
        nt.links.new(coord.outputs["Object"], mapa.inputs["Vector"])
        nt.links.new(mapa.outputs["Vector"], tex.inputs["Vector"])
        nt.links.new(tex.outputs["Fac"], rampa.inputs["Fac"])
        nt.links.new(rampa.outputs["Color"], bsdf.inputs["Base Color"])
    return m


bambu = material("bambu", (0.55, 0.34, 0.09), 0.28, ruido=(0.34, 0.17, 0.035), escala=1.6)
oscuro = material("nudo", (0.12, 0.055, 0.016), 0.4)
laca = material("laca", (0.28, 0.012, 0.008), 0.15)
asta = material("asta", (0.012, 0.009, 0.007), 0.18)
hilo = material("hilo", (0.018, 0.013, 0.01), 0.55)


def radio_exterior(z):
    r = 1.68 - 0.06 * math.sin(math.pi * z / LARGO)
    if z < 7:  # raíz acampanada
        r += 0.75 * ((7 - z) / 7) ** 2.2
    for n in NUDOS:
        r += 0.14 * math.exp(-((z - n) / 0.28) ** 2) - 0.04 * math.exp(-((z - n - 0.55) / 0.22) ** 2)
    return r


def radio_interior(z):
    puntos = [(0, 0.9), (5.5, 0.775), (12.5, 0.725), (24.5, 0.8), (39.5, 0.9), (LARGO, 1.0)]
    for (a, ra), (b, rb) in zip(puntos, puntos[1:]):
        if z <= b:
            return ra + (rb - ra) * (z - a) / (b - a)
    return 1.0


def malla(nombre, bm, mats):
    me = bpy.data.meshes.new(nombre)
    bm.to_mesh(me)
    bm.free()
    for m in mats:
        me.materials.append(m)
    ob = bpy.data.objects.new(nombre, me)
    escena.collection.objects.link(ob)
    return ob


def tubo():
    bm = bmesh.new()
    seg, anillos = 128, 700
    capas = []
    for exterior in (True, False):
        filas = []
        for i in range(anillos + 1):
            z = LARGO * i / anillos
            r = radio_exterior(z) if exterior else radio_interior(z)
            filas.append([bm.verts.new((r * math.cos(2 * math.pi * k / seg), r * math.sin(2 * math.pi * k / seg), z)) for k in range(seg)])
        for i in range(anillos):
            for k in range(seg):
                q = [filas[i][k], filas[i][(k + 1) % seg], filas[i + 1][(k + 1) % seg], filas[i + 1][k]]
                if not exterior:
                    q.reverse()
                f = bm.faces.new(q)
                f.smooth = True
                z = LARGO * (i + 0.5) / anillos
                if not exterior:
                    f.material_index = 1
                elif any(-0.12 < z - n < 0.12 or 0.42 < z - n < 0.6 for n in NUDOS):
                    f.material_index = 2
        capas.append(filas)
    ext, int_ = capas
    for k in range(seg):
        j = (k + 1) % seg
        bm.faces.new([ext[0][j], ext[0][k], int_[0][k], int_[0][j]])
        bm.faces.new([ext[-1][k], ext[-1][j], int_[-1][j], int_[-1][k]])
    return malla("tubo", bm, [bambu, laca, oscuro])


def cortar(ob, cortador):
    mod = ob.modifiers.new("corte", "BOOLEAN")
    mod.operation = "DIFFERENCE"
    mod.object = cortador
    mod.solver = "EXACT"
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.modifier_apply(modifier=mod.name)
    bpy.data.objects.remove(cortador)


def prisma(puntos_yz, ancho, mat):
    """Prisma extruido en X a partir de un perfil (y, z)."""
    bm = bmesh.new()
    a = [bm.verts.new((-ancho, y, z)) for y, z in puntos_yz]
    b = [bm.verts.new((ancho, y, z)) for y, z in puntos_yz]
    bm.faces.new(a)
    bm.faces.new(list(reversed(b)))
    n = len(a)
    for i in range(n):
        bm.faces.new([a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return malla("prisma", bm, [mat])


def cilindro(radio, largo, pos, rot, mat):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=64, radius1=radio, radius2=radio, depth=largo)
    ob = malla("cil", bm, [mat])
    ob.location = pos
    ob.rotation_euler = rot
    return ob


flauta = tubo()
for z, d, atras in AGUJEROS:
    cortar(flauta, cilindro(d / 2, 2.4, (0, 1.6 if atras else -1.6, z), (math.pi / 2, 0, 0), laca))
# utaguchi: bisel de 30 grados hacia fuera en el frente y apoyo de barbilla detrás
cortar(flauta, prisma([(-1.05, LARGO + 0.02), (-3.2, LARGO - 3.7), (-3.4, LARGO + 2), (-1.05, LARGO + 2)], 3, asta))
cortar(flauta, prisma([(0.9, LARGO + 0.02), (3.0, LARGO - 1.0), (3.0, LARGO + 2), (0.9, LARGO + 2)], 3, oscuro))
# inserto de asta (trapecio Kinko) sobre el filo
inserto = prisma([(-1.07, LARGO + 0.03), (-1.63, LARGO - 0.94), (-1.5, LARGO - 1.0), (-0.96, LARGO + 0.03)], 0.62, asta)
for v in inserto.data.vertices:
    if v.co.z < LARGO - 0.5:
        v.co.x *= 0.5

# atados
for centro, vueltas in [(50.6, 9), (37.0, 7), (9.0, 9), (4.0, 6)]:
    for i in range(vueltas):
        z = centro + (i - vueltas / 2) * 0.17
        bpy.ops.mesh.primitive_torus_add(major_radius=radio_exterior(z) + 0.02, minor_radius=0.085, major_segments=96, location=(0, 0, z))
        o = bpy.context.object
        o.data.materials.append(hilo)
# raicillas de la raíz
random.seed(8)
for fila, z in enumerate((0.5, 1.2, 1.9)):
    for k in range(26):
        a = 2 * math.pi * (k + 0.5 * (fila % 2)) / 26 + random.uniform(-0.05, 0.05)
        r = radio_exterior(z)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=random.uniform(0.1, 0.17), location=(r * math.cos(a), r * math.sin(a), z))
        o = bpy.context.object
        o.scale = (1, 1, 0.8)
        o.data.materials.append(oscuro)

todo = [o for o in escena.collection.objects if o.type == "MESH"]
grupo = bpy.data.objects.new("grupo", None)
escena.collection.objects.link(grupo)
for o in todo:
    o.parent = grupo

# escena: fondo washi, luz suave
mundo = bpy.data.worlds.new("m")
escena.world = mundo
mundo.use_nodes = True
fondo = mundo.node_tree.nodes["Background"]
fondo.inputs["Color"].default_value = (0.8, 0.74, 0.62, 1)
fondo.inputs["Strength"].default_value = 0.55


def sol(rot, fuerza, angulo=25):
    luz = bpy.data.lights.new("sol", "SUN")
    luz.energy = fuerza
    luz.angle = math.radians(angulo)
    o = bpy.data.objects.new("sol", luz)
    o.rotation_euler = [math.radians(v) for v in rot]
    escena.collection.objects.link(o)


sol((55, 0, -35), 3.0)
sol((70, 0, 70), 1.2, 60)

camara = bpy.data.cameras.new("c")
cam = bpy.data.objects.new("c", camara)
escena.collection.objects.link(cam)
escena.camera = cam
camara.type = "ORTHO"

escena.render.engine = "CYCLES"
escena.cycles.samples = 64
escena.cycles.use_denoising = True
escena.render.film_transparent = True
escena.view_settings.view_transform = "Standard"


def render(nombre, ancho, alto, escala, foco, direccion):
    camara.ortho_scale = escala
    d = Vector(direccion).normalized()
    cam.location = Vector(foco) + d * 100
    cam.rotation_euler = (-d).to_track_quat("-Z", "Y").to_euler()
    escena.render.resolution_x = ancho
    escena.render.resolution_y = alto
    escena.render.filepath = os.path.join(SALIDA, nombre)
    bpy.ops.render.render(write_still=True)


# acostada: frente y dorso (se gira el grupo para que quede horizontal)
def tumbar(giro_z):
    # orden ZYX: primero gira sobre su propio eje (para ver el dorso) y después se acuesta
    grupo.rotation_mode = "ZYX"
    grupo.rotation_euler = (0, math.radians(90), math.radians(180) if giro_z else 0)
    grupo.location = (-LARGO / 2, 0, 0)


tumbar(False)
render("flauta_frente.png", 1600, 220, LARGO + 3, (0, 0, 0), (0, -1, 0.12))
tumbar(True)
render("flauta_dorso.png", 1600, 220, LARGO + 3, (0, 0, 0), (0, -1, 0.12))
grupo.rotation_euler = (0, 0, 0)
grupo.location = (0, 0, 0)
render("utaguchi.png", 900, 900, 7.5, (0, -0.2, LARGO - 2), (0.55, -0.75, 0.55))
print("LISTO")
