const path=require('path')
const {app,BrowserWindow,ipcMain}=require('electron')

let mainWindow;
function creatWindow(){
     mainWindow=new BrowserWindow({
        width:400,
        height:600,
        title:'jlljjl',
        webPreferences:{
            preload: path.join(__dirname,'./preload.js')
        }
    })
    mainWindow.loadFile(path.join(__dirname,'./index/index.html'))
    mainWindow.setMenu(null)
    mainWindow.webContents.openDevTools()
}


app.whenReady().then(()=>{
    creatWindow();  
})
app.on('will')