import { _decorator, Camera, Component, Input, input, Node, screen, UITransform } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('CameraManager')
export class CameraManager extends Component {
    @property(Node)
    camera: Node = null;
    @property(Node)
    mapbackground: Node = null;
    @property(Node)
    canvas: Node = null;
    private mapbguitransform: UITransform = null
    private cam: Camera = null

    start() {
        input.on(Input.EventType.TOUCH_MOVE, this.movescene, this)
        this.mapbguitransform = this.mapbackground.getComponent(UITransform)
        this.cam = this.camera.getComponent(Camera)
    }
    onDestroy(): void {
        input.off(Input.EventType.TOUCH_MOVE, this.movescene, this)
    }
    movescene(event: any) {
        let newcameraposx = this.camera.position.x - event.getDeltaX()
        let newcameraposy = this.camera.position.y - event.getDeltaY()

        // 根据相机 orthoHeight 和屏幕宽高比计算实际可视区域半宽/半高
        const halfH = this.cam.orthoHeight
        const aspect = screen.windowSize.width / screen.windowSize.height
        const halfW = halfH * aspect

        // ---- 原方案（canvas UITransform 不随设备适配变化，有偏差） ----
        // let minx=this.mapbackground.position.x- this.mapbguitransform.contentSize.width/2+this.canvasuigtransform.contentSize.width/2
        // let maxx=this.mapbackground.position.x+ this.mapbguitransform.contentSize.width/2-this.canvasuigtransform.contentSize.width/2
        // let miny=this.mapbackground.position.y- this.mapbguitransform.contentSize.height/2+this.canvasuigtransform.contentSize.height/2
        // let maxy=this.mapbackground.position.y+ this.mapbguitransform.contentSize.height/2-this.canvasuigtransform.contentSize.height/2

        let minx = this.mapbackground.position.x - this.mapbguitransform.contentSize.width / 2 + halfW
        let maxx = this.mapbackground.position.x + this.mapbguitransform.contentSize.width / 2 - halfW
        let miny = this.mapbackground.position.y - this.mapbguitransform.contentSize.height / 2 + halfH
        let maxy = this.mapbackground.position.y + this.mapbguitransform.contentSize.height / 2 - halfH

        //钳制坐标
        newcameraposx = Math.min(Math.max(newcameraposx, minx), maxx)
        newcameraposy = Math.min(Math.max(newcameraposy, miny), maxy)

        this.camera.setPosition(newcameraposx, newcameraposy)
    }
    

    update(deltaTime: number) {
        
        
    }
}


