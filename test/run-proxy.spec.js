import chaiMod from 'chai';
import { fork } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const expect = chaiMod.expect;

const proxyPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../lib/run-proxy.js');

describe('The proxy process', function () {
  this.timeout(10000);

  it('exits when its parent disconnects', function (done) {
    const proxy = fork(proxyPath, ['http://localhost:9130', '3000', 'http://localhost', '3999']);
    proxy.on('exit', (code) => {
      expect(code).to.equal(0);
      done();
    });
    // give the proxy time to start, then simulate the parent going away
    setTimeout(() => proxy.disconnect(), 500);
  });
});
