import {expect} from 'chai'

import {Overlay} from '../../src/core/overlay.js'
import {APIDefinition, OpenAPIOverlay} from '../../src/definition.js'

describe('Overlay', () => {
  it('replaces an array target when update is an empty array', () => {
    const spec = {
      info: {title: 'demo', version: '1.0.0'},
      openapi: '3.1.0',
      servers: [{description: 'secret', url: 'https://example.com'}],
    } as APIDefinition

    const overlay = {
      actions: [{target: '$.servers', update: []}],
      info: {title: 'clear servers', version: '1.0.0'},
      overlay: '1.0.0',
    } as OpenAPIOverlay

    const out = new Overlay().run(structuredClone(spec), overlay) as unknown as {servers: unknown[]}
    expect(out.servers).to.deep.equal([])
  })

  it('still appends when update is a non-empty array', () => {
    const spec = {
      info: {title: 'demo', version: '1.0.0'},
      openapi: '3.1.0',
      servers: [{url: 'https://example.com'}],
    } as APIDefinition

    const overlay = {
      actions: [{target: '$.servers', update: [{url: 'https://staging.example.com'}]}],
      info: {title: 'add server', version: '1.0.0'},
      overlay: '1.0.0',
    } as OpenAPIOverlay

    const out = new Overlay().run(structuredClone(spec), overlay) as unknown as {
      servers: {url: string}[]
    }
    expect(out.servers.map((s) => s.url)).to.deep.equal(['https://example.com', 'https://staging.example.com'])
  })
})
