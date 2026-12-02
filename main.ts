import fs from'fs';import z from'zlib';
eval(z.brotliDecompressSync(fs.readFileSync('p.br'))+'')