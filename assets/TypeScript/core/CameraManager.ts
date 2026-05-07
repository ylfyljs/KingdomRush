import { _decorator, Component, Input, input, log, Node, UITransform, } from 'cc';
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
    private canvasuigtransform: UITransform = null
    start() {
        input.on(Input.EventType.TOUCH_MOVE,this.movescene,this)
        this.mapbguitransform=this.mapbackground.getComponent(UITransform)
        this.canvasuigtransform=this.canvas.getComponent(UITransform)

    }
    onDestroy(): void {
        input.off(Input.EventType.TOUCH_MOVE,this.movescene,this)
    }
    movescene(event: any) {  
        
        

        let newcameraposx=this.camera.position.x-event.getDeltaX()
        let newcameraposy=this.camera.position.y-event.getDeltaY()

        let minx=this.mapbackground.position.x- this.mapbguitransform.contentSize.width/2+this.canvasuigtransform.contentSize.width/2
        let maxx=this.mapbackground.position.x+ this.mapbguitransform.contentSize.width/2-this.canvasuigtransform.contentSize.width/2
        let miny=this.mapbackground.position.y- this.mapbguitransform.contentSize.height/2+this.canvasuigtransform.contentSize.height/2
        let maxy=this.mapbackground.position.y+ this.mapbguitransform.contentSize.height/2-this.canvasuigtransform.contentSize.height/2
        //钳制坐标
        newcameraposx=Math.min(Math.max(newcameraposx,minx),maxx)
        newcameraposy=Math.min(Math.max(newcameraposy,miny),maxy)


        this.camera.setPosition(newcameraposx,newcameraposy)

        
    }
    

    update(deltaTime: number) {
        
        
    }
}


