const {chromium}=require('playwright'), assert=require('node:assert/strict')
;(async()=>{
 const server=require('http').createServer((req,res)=>{
 const name=req.url==='/'?'index.html':req.url.slice(1)
 if(!/^[\w.-]+\.(html|css|js|png|webmanifest)$/.test(name)||!require('fs').existsSync(name)){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',({'js':'application/javascript','css':'text/css','html':'text/html','png':'image/png','webmanifest':'application/manifest+json'})[name.split('.').pop()])
 res.end(require('fs').readFileSync(name))
}).listen(8174,'127.0.0.1')
 const browser=await chromium.launch({channel:'msedge',headless:true})
 try{
 const page=await browser.newPage()
 page.on('pageerror',e=>console.error(e))
 await page.goto('http://127.0.0.1:8174/')
 await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true))
 for(let width of [1280,390,320]){
 await page.setViewportSize({width,height:860})
 await page.screenshot({path:width+'.png'})
 assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth))
 }
 await page.click('.hero button')
 await page.click('.study button.primary')
 for(let i=0;i<3;i++){
 await page.fill('input',String(await page.evaluate(()=>session.q[1])))
 await page.click('form button')
 await page.click('#feedback button')
 }
 await page.reload()
 assert.equal(await page.textContent('strong'),'30')
 await page.context().setOffline(true)
 await page.reload()
 await page.click('nav button:nth-child(2)')
 for(let i=0;i<4;i++){
 await page.locator('.tabs button').nth(i).click()
 console.log(await page.locator('.row').count())
 }
 await page.click('nav button:nth-child(3)')
 console.log(await page.textContent('main h3'))
 await page.click('nav button:first-child')
 await page.click('.outline')
 for(let i=0;i<5;i++){
 await page.fill('input','1/2')
 await page.click('form button')
 await page.click('#feedback button')
 }
  await page.click('[aria-label="Settings"]')
 const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Export',exact:true}).click()])
 const path=await download.path()
 const before=await page.evaluate(()=>localStorage.getItem('forma'))
 await page.evaluate(()=>localStorage.clear())
 page.once('dialog',d=>d.accept())
 await page.setInputFiles('input[type=file]',path)
 await page.waitForSelector('dialog',{state:'hidden'})
 assert.equal(JSON.parse(await page.evaluate(()=>localStorage.getItem('forma'))).goal,JSON.parse(before).goal)
 assert.equal(await page.evaluate(()=>topics.filter(done).length),1)
 console.log('Complete')
 }finally{server.close();await browser.close()}
})()



