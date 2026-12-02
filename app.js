import Koa from 'koa'
import path from 'path'
import BodyParser from 'koa-bodyparser'
import Views from 'koa-ejs'
import Static from 'koa-static'
import webpackConfig from './webpack.config.babel.js'
import webpack from 'webpack'
import connect from 'koa-connect'
import webpackDevMiddleware from 'webpack-dev-middleware'
import webpackHotMiddleware from 'webpack-hot-middleware'
import Users from './routes/user.js'

const app = new Koa()

Views(app, {
  root: path.join(__dirname, 'views'),
  layout: 'layout',
  viewExt: 'ejs',
  cache: false,
  debug: false
})

const compiler = webpack(webpackConfig)

const wdm = webpackDevMiddleware(compiler, { stats: 'errors-warnings' })
app.use(connect(wdm))
app.use(connect(webpackHotMiddleware(compiler)))
app.use(Static(path.join(__dirname, 'static')))
app.use(BodyParser())

app.use(Users.routes()).use(Users.allowedMethods())
app.listen(8080)

global.console.log(`server is listen, http://localhost:8080`)
