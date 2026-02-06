import { WindIcon } from 'lucide-react';
import React, { useEffect, useRef } from 'react'
import * as THREE from "three"
import { FontLoader, OrbitControls, Reflector, TextGeometry } from 'three/examples/jsm/Addons.js';
import { Text } from 'troika-three-text';


const Hero = () => {
    const ref=useRef();

    useEffect(()=>{
        const scene=new THREE.Scene();
        const camera=new THREE.PerspectiveCamera(60,window.innerWidth/window.innerHeight,0.1,1000);
        scene.add(camera);
        camera.position.z=8;
        camera.position.y=5;
        camera.position.x=-2;
        camera.lookAt(0,0,0);

        const renderer=new THREE.WebGLRenderer({alpha:true});
        renderer.setSize(window.innerWidth,window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        ref.current.appendChild(renderer.domElement);

        const geometry=new THREE.SphereGeometry(1,32,32);
        const material=new THREE.MeshLambertMaterial({color:0xffffff});
        const sphere=new THREE.Mesh(geometry,material);
        sphere.scale.set(0.3,0.3,0.3)
        sphere.position.y=1;
        sphere.position.x=-2;
        sphere.position.z=2;
        //scene.add(sphere);
        scene.background=new THREE.Color(0x2a2a2a);

        const tgeometry = new THREE.TorusGeometry( 0.5, 0.25, 8, 50 );
        const tmaterial = new THREE.MeshLambertMaterial( { color: 0xffffff } );
        const torus = new THREE.Mesh( tgeometry, tmaterial );
        torus.position.set(2,1,2);
        torus.scale.set(0.3,0.3,0.3);
        //scene.add( torus );

        const wgeo=new THREE.CircleGeometry(8,256);
        const loader=new THREE.TextureLoader();
        const texture=loader.load("/water.jfif");
        const wmat=new THREE.ShaderMaterial({
            //side:THREE.DoubleSide,
            transparent:true,
            depthWrite:false,
            uniforms:{
                uTexture:{value:texture},
                uTime:{value:0.0}
            },
            vertexShader:`
            uniform float uTime;
            varying vec2 vUv;
            void main(){
            vUv=uv;
            vec3 pos=position;
            gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
            }
            `,
            fragmentShader:`
            uniform sampler2D uTexture;
            uniform float uTime;
            varying vec2 vUv;
            void main(){
            vec2 uv=vUv;
            uv.x+=sin(uTime*0.2)*0.02;
            uv.y+=cos(uTime*0.15)*0.02;
            vec4 color=texture2D(uTexture,uv);
            gl_FragColor=vec4(color.rgb,0.45);
            }
            `
        });
        const wmesh=new THREE.Mesh(wgeo,wmat);
        wmesh.position.set(0,-0.4,0);
        wmesh.rotation.x=-Math.PI/2;
        scene.add(wmesh,torus,sphere);
        
        scene.add(new THREE.AmbientLight(0xffffff,1));
        const directionallight=new THREE.DirectionalLight(0xffffff,3);
        directionallight.position.set(0,3,0);
        directionallight.castShadow=true;
        scene.add(directionallight);
        //const controls=new OrbitControls(camera,renderer.domElement);


        const textmesh=new Text();
        textmesh.text="Hello World";
        textmesh.fontSize=1;
        textmesh.color=new THREE.Color(0.8,0.8,0.8);
        textmesh.position.set(-2.2,0.4,2);
        //textmesh.rotation.y=Math.PI/4;
        textmesh.scale.set(0.7,0.7,0.7);
        scene.add(textmesh);
        textmesh.sync();
        //------reflactor-----------//
        const mgeo=new THREE.CircleGeometry(8,256);
        const mirror=new Reflector(mgeo,{
            clipBias:0.003,
            textureWidth:window.innerWidth*window.devicePixelRatio,
            textureHeight:window.innerHeight*window.devicePixelRatio,
            color:0xb5b5b5
        });
        mirror.receiveShadow=true;
        mirror.rotation.x=-Math.PI/2;
        mirror.position.y=-0.5;
        scene.add(mirror);
        
        //-------points--------//
        const pt=loader.load("/dot.png");
        const point=[];
        for(let i=0;i<3000;i++){
           point.push(
            Math.random()*35-17,
            Math.random()*10+5,
            Math.random()*30-15,
           )
        }
        const sgeo=new THREE.BufferGeometry();
        sgeo.setAttribute("position",new THREE.Float32BufferAttribute(point,3));
        const smat=new THREE.PointsMaterial({
            color:0xffffff,
            size:0.07,
            map:pt,
            transparent:true
        });
        const points=new THREE.Points(sgeo,smat);
        scene.add(points);

        function animate(){
            torus.rotation.y+=0.05;
            sphere.rotation.y+=0.01;
            requestAnimationFrame(animate);
            renderer.render(scene,camera);
            //controls.update();
            wmat.uniforms.uTime.value+=0.1;
        }
        animate();
    })
  return (
    <div ref={ref}>
      
    </div>
  )
}

export default Hero