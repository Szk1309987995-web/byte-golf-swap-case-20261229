import * as f from 'node:fs';
const x = f.readdirSync('/input')[0];
f.writeFileSync('/output/' + x.slice(0, -3) + '.out',
    f.readFileSync('/input/' + x).map(b => ((b | 32) - 97 >>> 0) < 26 ? b ^ 32 : b));
