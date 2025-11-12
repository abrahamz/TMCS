import http from 'http';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load the data structure
const dataStructure = JSON.parse(
  readFileSync(join(__dirname, '..', '..', 'data_structure.json'), 'utf-8')
);

// Build a map of all configurations by UUID for quick lookup
const configMap = new Map();
const partMap = new Map();

function buildMaps(node, parentUuid = null) {
  // Store configuration
  configMap.set(node.uuid, {
    uuid: node.uuid,
    partUuid: node.partUuid,
    endUnitSerialNo: node.endUnitSerialNo,
    parentUuid: parentUuid,
  });

  // Store part (generate mock part data if not exists)
  if (!partMap.has(node.partUuid)) {
    partMap.set(node.partUuid, {
      uuid: node.partUuid,
      name: `Part ${node.partUuid.substring(0, 8)}`,
      version: null,
      status: 'configuration',
      unit: 'ea',
    });
  }

  // Recursively process children
  if (node.children && node.children.length > 0) {
    node.children.forEach((child) => {
      buildMaps(child, node.uuid);
    });
  }
}

// Build maps from the data structure
buildMaps(dataStructure);

// Special case: mark the root as "Time Machine"
if (dataStructure.partUuid) {
  partMap.set(dataStructure.partUuid, {
    uuid: dataStructure.partUuid,
    name: 'Time Machine',
    version: null,
    status: 'configuration',
    unit: 'ea',
  });
}

const PORT = 3001;

const server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Parse URL
  const url = new URL(req.url, `http://${req.headers.host}`);

  // Route: /api/configs/:uuid (get single config)
  const configMatch = url.pathname.match(/^\/api\/configs\/(.+)$/);
  if (configMatch && !url.pathname.includes('/children')) {
    const configUuid = configMatch[1];
    const config = configMap.get(configUuid);

    if (config) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(config));
    } else {
      // Check if it's the root config
      if (configUuid === dataStructure.uuid) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(
          JSON.stringify({
            uuid: dataStructure.uuid,
            partUuid: dataStructure.partUuid,
            endUnitSerialNo: dataStructure.endUnitSerialNo,
          })
        );
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Configuration not found' }));
      }
    }
    return;
  }

  // Route: /api/configs/children
  if (url.pathname === '/api/configs/children') {
    const parentUuid = url.searchParams.get('parentUuid');

    let children = [];
    if (parentUuid) {
      // Find children of the specified parent
      children = Array.from(configMap.values()).filter(
        (config) => config.parentUuid === parentUuid
      );
    } else {
      // Return root configurations (configs with no parent)
      children = Array.from(configMap.values()).filter(
        (config) => config.parentUuid === null
      );
      // If no root configs found, return the main root config
      if (children.length === 0 && dataStructure.uuid) {
        children = [
          {
            uuid: dataStructure.uuid,
            partUuid: dataStructure.partUuid,
            endUnitSerialNo: dataStructure.endUnitSerialNo,
          },
        ];
      }
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(children));
    return;
  }

  // Route: /api/parts/:uuid
  const partsMatch = url.pathname.match(/^\/api\/parts\/(.+)$/);
  if (partsMatch) {
    const partUuid = partsMatch[1];
    const part = partMap.get(partUuid);

    if (part) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(part));
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Part not found' }));
    }
    return;
  }

  // 404 for other routes
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`);
  console.log(`Available endpoints:`);
  console.log(`  GET /api/configs/children`);
  console.log(`  GET /api/configs/children?parentUuid=<uuid>`);
  console.log(`  GET /api/parts/<uuid>`);
});

