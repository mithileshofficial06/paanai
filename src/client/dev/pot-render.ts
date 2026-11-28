// Dev page: high-resolution renders of glazed pots on a transparent background, for the demo film.
// http://127.0.0.1:5173/dev/pot-render.html?target=moon-jar&fx=celadon,crackle&glaze=tin&atm=reduction&size=1600
// window.renderAt(deg) renders the pot turned by deg degrees and returns a PNG data URL.
import { Color, DirectionalLight, Mesh, Scene, type MeshPhysicalMaterial } from 'three';
import { OFFICIAL } from '../../shared/content/commissions';
import { recipeToLog } from '../../shared/content/recipes';
import { replay } from '../../shared/core/shape';
import { firedLook, clayLook } from '../app/glazeLook';
import { CameraRig } from '../three/cameraRig';
import { displayFromProfile } from '../three/displayProfile';
import { createStudioEnvironment } from '../three/environment';
import { createGlazeMaterial, setGlazeHeight } from '../three/glazeMaterial';
import { PotGeometry } from '../three/potMesh';
import { createRenderer } from '../three/renderer';

const q = new URLSearchParams(location.search);
const c = OFFICIAL.find((x) => x.id === (q.get('target') ?? 'moon-jar')) ?? OFFICIAL[0]!;
const size = Number(q.get('size') ?? '1600');
const zoom = Number(q.get('zoom') ?? '1.7');
const pitch = Number(q.get('pitch') ?? '0');
const fx = (q.get('fx') ?? '').split(',').filter(Boolean);
const atmosphere = q.get('atm') === 'oxidation' ? 'oxidation' : 'reduction';
const look =
  q.get('clay') === '1'
    ? clayLook()
    : firedLook(
        { glazes: [q.get('glaze') ?? 'clear'], application: (q.get('app') as 'dip' | 'pour' | 'double-dip') ?? 'dip' },
        { survived: true, defects: [], effects: fx, newDiscoveries: [], atmosphere, kilnScore: 0, seed: 7 }
      );

const canvas = document.getElementById('c') as HTMLCanvasElement;
const renderer = createRenderer(canvas, { antialias: true, preserve: true });
renderer.setClearColor(0x000000, 0);
const scene = new Scene();
scene.environment = createStudioEnvironment(renderer).texture;
// Night studio light: warm key, ember rim from behind, cool cobalt fill.
const key = new DirectionalLight(new Color(1.0, 0.93, 0.85), 1.7);
key.position.set(-12, 20, 18);
const rim = new DirectionalLight(new Color(1.0, 0.42, 0.12), 2.2);
rim.position.set(10, 6, -18);
const fill = new DirectionalLight(new Color(0.45, 0.55, 1.0), 0.6);
fill.position.set(16, 4, 10);
scene.add(key, rim, fill);

const geo = new PotGeometry();
const d = displayFromProfile(replay(recipeToLog(c.recipe)));
geo.update(d, { time: 0, reducedMotion: true });
const mat: MeshPhysicalMaterial = createGlazeMaterial(look, 7);
setGlazeHeight(mat, d.height);
const mesh = new Mesh(geo.geometry, mat);
scene.add(mesh);

const rig = new CameraRig();
renderer.setPixelRatio(1);
renderer.setSize(size, size, false);
rig.setViewport(size, size);

function renderAt(deg: number): string {
  mesh.rotation.y = (deg * Math.PI) / 180;
  rig.update(0, d.height, d.maxOuter(), false, true, 0);
  rig.camera.zoom = zoom;
  if (pitch) rig.camera.position.y += pitch;
  rig.camera.updateProjectionMatrix();
  renderer.render(scene, rig.camera);
  return renderer.domElement.toDataURL('image/png');
}

(window as unknown as { renderAt: typeof renderAt; potTitle: string }).renderAt = renderAt;
(window as unknown as { potTitle: string }).potTitle = c.title;
renderAt(0);
document.body.dataset.ready = '1';
