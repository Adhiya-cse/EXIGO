import { createServer } from 'node:http'
import app from '../../server/app.js'

export const config = { path: '/api/*' }

export default createServer(app)
