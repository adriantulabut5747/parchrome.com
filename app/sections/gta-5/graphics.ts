// The best graphics settings of both PC versions, in the order of the game's menu. Costs of Legacy: NVIDIA's own test of every setting.
// Enhanced: PC Gamer's test (Very High RT over Maximum RT) and the lists of Hone and Twisted Voxel. The pictures: public/aaa/gta-5/set/<id>.webp.
import type { Pc, Setting } from '../ac/Settings';

type Three = readonly [Pc, Pc, Pc];
export const PCS: Record<'enh' | 'leg', Three> = {
  enh: [['enh-slow', 'Slow PC', 'Ray tracing is off. It still looks better than Legacy and runs well on small cards.'], ['enh-mid', 'Most PCs', 'The new light and reflections, with help from DLSS or FSR. Start here.'], ['enh-strong', 'Strong PC', 'As high as it makes sense. Maximum RT costs a lot and looks noisier when you move.']],
  leg: [['leg-slow', 'Slow PC', 'Everything that costs frames is down. The city stays full enough to enjoy.'], ['leg-mid', 'Most PCs', 'Nearly the highest settings, without the few that eat your frames. Start here.'], ['leg-strong', 'Strong PC', 'Everything you can see is up. Only what you can’t see stays off.']],
};
export const ROWS: Record<'enh' | 'leg', readonly Setting[]> = {
  enh: [
    ['Graphics Preset', 'Very High', 'Very High RT', 'Very High RT', 3, 'Set this first. Very High RT gave PC Gamer’s RTX 4070 about 35 frames more than Maximum RT.'],
    ['Enable Ray Tracing', 'Off', 'On', 'On', 3, 'Real shadows, light and reflections. This is what makes Enhanced look new, and what costs the most.'],
    ['Frame Scaling', 'DLSS or FSR', 'DLSS or FSR', 'Off', 0, 'It draws a smaller picture and makes it bigger. It gives you frames. Take DLSS on an NVIDIA RTX card, FSR on any other.'],
    ['Frame Scaling Quality', 'Quality', 'Quality', 'Off', 0, 'Quality is the sharpest step. Go lower only if you still need frames.'],
    ['Ray Traced Reflections', 'Off', 'Very High', 'Very High', 2, 'Cars and wet streets mirror the city. Lower this one first if ray tracing is too slow.'],
    ['Texture Quality', 'High', 'Very High', 'Very High', 0, 'Costs memory, not speed. Take High if your card has 4 GB.'],
    ['Grass Quality', 'Normal', 'High', 'Very High', 3, 'You feel it out in the hills, not in the city.'],
    ['Shadow Quality', 'High', 'Very High', 'Very High', 2, 'How sharp the shadows are.'],
    ['Post FX', 'Normal', 'High', 'Very High', 1, 'Glow, blur and the light in the air.'],
    ['Motion Blur Strength', 'Zero', 'Zero', 'Zero', 0, 'Smears the picture when you turn. It is a matter of taste.'],
    ['In-Game Depth of Field', 'Off', 'Off', 'Off', 1, 'Blurs what is far away while you play.'],
    ['Distance Scaling', 'Low', 'Middle', 'High', 2, 'How far away you see cars, people and small things.'],
    ['Extended Distance Scaling', 'Zero', 'Zero', 'Low', 3, 'The first slider to cut when the frames jump up and down.'],
  ],
  leg: [
    ['FXAA', 'On', 'On', 'On', 0, 'Smooth edges for almost nothing.'],
    ['MSAA', 'Off', 'Off', 'X2', 3, 'Smoother edges, but it eats frames and memory.'],
    ['Population Density', 'Half', '75%', 'Full', 2, 'More people and cars. It works the processor.'],
    ['Distance Scaling', 'Half', '75%', 'Full', 2, 'How far away you see cars, people and small things.'],
    ['Texture Quality', 'High', 'Very High', 'Very High', 0, 'Costs memory, not speed. Take Normal if your card has 1 GB.'],
    ['Shader Quality', 'High', 'Very High', 'Very High', 1, 'Never take Normal. The streets go flat and blurry.'],
    ['Shadow Quality', 'Normal', 'High', 'Very High', 2, 'How sharp the shadows are.'],
    ['Reflection Quality', 'Normal', 'High', 'Very High', 2, 'Costs the most in a wet city full of traffic.'],
    ['Reflection MSAA', 'Off', 'Off', 'Off', 2, 'You can’t see it. NVIDIA says to leave it off on every PC.'],
    ['Water Quality', 'High', 'High', 'Very High', 1, 'Lower saves almost nothing.'],
    ['Particles Quality', 'Normal', 'High', 'Very High', 1, 'Smoke and explosions.'],
    ['Grass Quality', 'Normal', 'High', 'Very High', 3, 'The most expensive one of all, out in the hills. Leave Ultra alone.'],
    ['Soft Shadows', 'Sharp', 'Softer', 'NVIDIA PCSS', 2, 'Soft edges on shadows. PCSS costs 6 frames at the most. On AMD take AMD CHS.'],
    ['Post FX', 'Normal', 'High', 'Very High', 1, 'Glow, blur and the light in the air. Ultra costs some players 10 frames.'],
    ['Ambient Occlusion', 'Normal', 'High', 'High', 1, 'Small shadows where things touch. NVIDIA calls it a must.'],
    ['Long Shadows', 'Off', 'Off', 'Off', 1, 'Only at sunrise and sunset. It costs 3 frames, and hardly anyone sees it.'],
    ['High Resolution Shadows', 'Off', 'Off', 'On', 2, 'Only works with Shadow Quality on Very High.'],
    ['High Detail Streaming While Flying', 'Off', 'On', 'On', 1, 'Less pops up below you in a plane. It costs about 4 frames.'],
    ['Extended Distance Scaling', 'Zero', 'Zero', 'Low', 3, 'The biggest cost in a chase with police and explosions.'],
  ],
};
