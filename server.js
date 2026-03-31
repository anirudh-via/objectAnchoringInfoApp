import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const scene = {
  id: 'demo-scene-01',
  mode: 'screen-space-tracking',
  objects: [
    {
      id: 'obj-monitor',
      label: 'Studio Monitor',
      confidence: 98,
      distance: '1.2m away',
      boundingBox: { x: 12, y: 28, width: 34, height: 30 },
      systemData: {
        warranty: 'Warranty active until March 14, 2028',
        specs: '27-inch 5K display · USB-C hub · ambient sensor',
        details: 'System-defined product metadata, manuals, and service history are attached to this object trigger.',
      },
      userData: {
        notes: [
          { id: 'n1', title: 'Calibration note', body: 'Brightness locked to 72% for color review sessions.' },
          { id: 'n2', title: 'Desk setup', body: 'Keep top edge aligned with camera frame for stable anchoring.' },
        ],
        audio: [{ id: 'a1', title: 'Voice memo 01' }],
        images: [{ id: 'i1', title: 'Cable routing reference' }, { id: 'i2', title: 'Mounting photo' }],
      },
      visibility: 'Shared',
      bubbles: [
        { type: 'system', count: 2, panel: 'Manuals' },
        { type: 'notes', count: 2, panel: 'Notes' },
        { type: 'audio', count: 1, panel: 'Add (+)' },
        { type: 'images', count: 2, panel: 'Visibility' },
      ],
    },
    {
      id: 'obj-speaker',
      label: 'Smart Speaker',
      confidence: 94,
      distance: '2.8m away',
      boundingBox: { x: 56, y: 22, width: 22, height: 24 },
      systemData: {
        warranty: 'Warranty active until November 2, 2027',
        specs: 'Spatial audio · Wi‑Fi 6 · voice assistant enabled',
        details: 'Supports far-object interaction with zoom and tap-to-focus behavior in the prototype flow.',
      },
      userData: {
        notes: [{ id: 'n3', title: 'Placement', body: 'Best voice pickup when kept 20cm from the wall.' }],
        audio: [],
        images: [{ id: 'i3', title: 'Living room placement' }],
      },
      visibility: 'Private',
      bubbles: [
        { type: 'system', count: 2, panel: 'Manuals' },
        { type: 'notes', count: 1, panel: 'Notes' },
      ],
    },
    {
      id: 'obj-chair',
      label: 'Ergo Chair',
      confidence: 91,
      distance: '0.9m away',
      boundingBox: { x: 48, y: 54, width: 30, height: 28 },
      systemData: {
        warranty: 'Warranty active until July 9, 2029',
        specs: 'Lumbar support · mesh back · 4D armrests',
        details: 'User-generated notes, images, and audio can be attached and surfaced through anchored bubbles.',
      },
      userData: {
        notes: [
          { id: 'n4', title: 'Maintenance', body: 'Tighten left armrest every quarter.' },
          { id: 'n5', title: 'Fit', body: 'Seat depth marker set to position 3.' },
        ],
        audio: [{ id: 'a2', title: 'Assembly memo' }],
        images: [{ id: 'i4', title: 'Adjustment guide' }, { id: 'i5', title: 'Replacement part photo' }, { id: 'i6', title: 'Fabric close-up' }],
      },
      visibility: 'Public',
      bubbles: [
        { type: 'system', count: 2, panel: 'Manuals' },
        { type: 'notes', count: 2, panel: 'Notes' },
        { type: 'audio', count: 1, panel: 'Add (+)' },
        { type: 'images', count: 3, panel: 'Visibility' },
      ],
    },
  ],
};

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/scene', (req, res) => {
  res.json(scene);
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(process.env.PORT || 3001, () => {
  console.log('Server listening');
});
