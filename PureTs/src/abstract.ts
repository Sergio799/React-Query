abstract class TakePhoto {
    constructor(
        public cameraMode: string,
        public filterMode: string
    ) {}  
}

const Na = new TakePhoto("test", "Test");
console.log(Na);