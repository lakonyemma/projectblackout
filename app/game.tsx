"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";

type GameStatus = "briefing" | "playing" | "escaped" | "caught";

function Facility({ powered, doors }: { powered: boolean; doors: boolean[] }) {
  const wall = "#171c20";
  return <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.08, 0]} receiveShadow><planeGeometry args={[28, 38]} /><meshStandardMaterial color="#252a2d" roughness={.92} /></mesh>
    <mesh position={[0,5,-19]}><boxGeometry args={[28,10,.5]}/><meshStandardMaterial color={wall}/></mesh>
    <mesh position={[0,5,19]}><boxGeometry args={[28,10,.5]}/><meshStandardMaterial color={wall}/></mesh>
    <mesh position={[-14,5,0]}><boxGeometry args={[.5,10,38]}/><meshStandardMaterial color={wall}/></mesh>
    <mesh position={[14,5,0]}><boxGeometry args={[.5,10,38]}/><meshStandardMaterial color={wall}/></mesh>
    <mesh position={[0,10,0]}><boxGeometry args={[28,.4,38]}/><meshStandardMaterial color="#101417"/></mesh>
    {Array.from({length:7},(_,i)=><group key={i} position={[0,0,-15+i*5]}>
      {[-13.55,13.55].map(x=><mesh key={x} position={[x,2.1,0]}><boxGeometry args={[.15,4.2,.16]}/><meshStandardMaterial color="#39434a"/></mesh>)}
      <mesh position={[0,9.5,0]}><boxGeometry args={[2.2,.08,.7]}/><meshStandardMaterial color={powered?"#8a2020":"#28353a"} emissive={powered?"#b51f1f":"#000"} emissiveIntensity={powered?1.8:0}/></mesh>
    </group>)}
    {[-1,1].map(side=><group key={side}>
      <mesh position={[side*7.2,1.1,-7]}><boxGeometry args={[1.2,2.2,2.2]}/><meshStandardMaterial color="#30383c"/></mesh>
      <mesh position={[side*7.2,2.25,-7]}><boxGeometry args={[1.3,.12,2.3]}/><meshStandardMaterial color="#657078"/></mesh>
      <mesh position={[side*7.2,1.2,8]}><boxGeometry args={[1.8,2.4,1.5]}/><meshStandardMaterial color="#20272b"/></mesh>
    </group>)}
    {[-1,1].map(side=><group key={"hide-locker-"+side} position={[side*10.7,0,5.2]}>
      <mesh position={[0,1.25,0]}><boxGeometry args={[1.35,2.5,.9]}/><meshStandardMaterial color="#26343a" metalness={.35} roughness={.65}/></mesh>
      <mesh position={[side===-1?.38:-.38,1.25,.47]}><boxGeometry args={[.035,2.15,.025]}/><meshStandardMaterial color="#82939a" metalness={.6}/></mesh>
      <mesh position={[0,2.3,.49]}><boxGeometry args={[.22,.08,.04]}/><meshStandardMaterial color="#d34a54" emissive="#8b2028" emissiveIntensity={.6}/></mesh>
    </group>)}
    <mesh position={[0,1.7,-15.7]}><boxGeometry args={[3.4,3.4,.3]}/><meshStandardMaterial color="#252c30"/></mesh>
    <mesh position={[0,1.7,-15.5]}><boxGeometry args={[2.8,2.8,.08]}/><meshStandardMaterial color={powered?"#153b2a":"#4a1717"} emissive={powered?"#1b6a3d":"#6d1010"} emissiveIntensity={powered?1.4:.5}/></mesh>
    <mesh position={[0,.7,-9]}><boxGeometry args={[2.1,1.4,1.1]}/><meshStandardMaterial color="#343b3e" metalness={.55} roughness={.5}/></mesh>
    <mesh position={[0,1.45,-9]}><boxGeometry args={[1.3,.08,.7]}/><meshStandardMaterial color={powered?"#28c879":"#8b2525"} emissive={powered?"#28c879":"#8b2525"} emissiveIntensity={2}/></mesh>
    {[-5,5].map(x=><group key={x} position={[x,0,-2]}>
      <mesh position={[0,1.2,0]}><boxGeometry args={[.12,2.4,.12]}/><meshStandardMaterial color="#525d62"/></mesh>
      <mesh position={[0,2.3,0]}><boxGeometry args={[1.8,.12,.12]}/><meshStandardMaterial color="#525d62"/></mesh>
    </group>)}
    {[-1,1].map(side=><group key={`partition-${side}`}>
      {[-15,-7.5,-.5,7.5,15].map((z,i)=><mesh key={i} position={[side*4.55,2.1,z]}><boxGeometry args={[.22,4.2,i===0||i===4?3.8:3.1]}/><meshStandardMaterial color="#202a30" roughness={.86}/></mesh>)}
      <mesh position={[side*8.8,.8,-4]}><boxGeometry args={[1.1,1.6,1.1]}/><meshStandardMaterial color="#303a40" metalness={.25}/></mesh>
      <mesh position={[side*10.8,1.2,5]}><boxGeometry args={[1.5,2.4,1.5]}/><meshStandardMaterial color="#252d32"/></mesh>
      <pointLight position={[side*8,2.8,-4]} color={side===-1?"#397e9a":"#8b3942"} intensity={.65} distance={7}/>
    </group>)}

    {[-1,1].flatMap((side,si)=>[-4,3.5,11].map((z,zi)=>{const index=si*3+zi;return <group key={`door-${index}`} position={[side*4.55,0,z]} rotation={[0,doors[index]?(side===-1?1:-1)*1.35:0,0]}><mesh position={[0,1.8,1.35]}><boxGeometry args={[.16,3.6,2.7]}/><meshStandardMaterial color={doors[index]?"#405b50":"#35434a"} metalness={.45} roughness={.62}/></mesh><mesh position={[side===-1?.09:-.09,1.8,.35]}><boxGeometry args={[.035,.22,.08]}/><meshStandardMaterial color="#d7b66b" metalness={.7}/></mesh></group>;}))}
    {[-1,1].flatMap(side=>[-1,1].map(row=><group key={`room-${side}-${row}`} position={[side*9.2,0,row*7.8]}>
      <mesh position={[0,1.05,0]}><boxGeometry args={[2.2,2.1,1.4]}/><meshStandardMaterial color="#29343a" metalness={.25}/></mesh>
      <mesh position={[0,2.16,0]}><boxGeometry args={[2.25,.1,1.45]}/><meshStandardMaterial color="#66747a"/></mesh>
      <mesh position={[side*.8,1.7,-1.1]}><boxGeometry args={[.08,.5,.08]}/><meshStandardMaterial color="#a9b5ba"/></mesh>
      <pointLight position={[0,3.2,1.5]} color={row<0?"#638da0":"#9b5360"} intensity={.45} distance={6}/>
    </group>))}
    <pointLight position={[0,7.5,-9]} intensity={powered?2.5:.15} color={powered?"#4bff9a":"#9b2525"} distance={14}/>
    <pointLight position={[0,7.5,12]} intensity={.4} color="#8aa4b5" distance={16}/>
  </group>;
}
function PowerCell({position,collected}:{position:[number,number,number];collected:boolean}) {
  if(collected)return null;
  return <group position={position}><mesh rotation={[.4,.5,0]}><octahedronGeometry args={[.42,0]}/><meshStandardMaterial color="#83eaff" emissive="#36bce8" emissiveIntensity={2.5} metalness={.5} roughness={.2}/></mesh><pointLight intensity={1.2} color="#43cfff" distance={4}/></group>;
}
function Entity({position}:{position:React.MutableRefObject<THREE.Vector3>}) {
  const ref=useRef<THREE.Group>(null);
  useFrame(()=>{if(ref.current){ref.current.position.copy(position.current);ref.current.position.y=1.35+Math.sin(performance.now()*.002)*.12;}});
  return <group ref={ref}>
    <mesh scale={[.68,1.25,.48]}><sphereGeometry args={[1,16,16]}/><meshStandardMaterial color="#050607" roughness={.25}/></mesh>
    <mesh position={[-.2,.2,.42]}><sphereGeometry args={[.055,8,8]}/><meshBasicMaterial color="#ff253d"/></mesh>
    <mesh position={[.2,.2,.42]}><sphereGeometry args={[.055,8,8]}/><meshBasicMaterial color="#ff253d"/></mesh>
    <pointLight position={[0,.4,.6]} color="#c20b25" intensity={.7} distance={2.5}/>
  </group>;
}
function World({powered,cells,setCells,cards,setCards,setStatus,setHint,active,cameraMode,onNav}:{powered:boolean;cells:number;setCells:(n:number)=>void;cards:number;setCards:(n:number)=>void;setStatus:(s:GameStatus)=>void;setHint:(s:string)=>void;active:boolean;cameraMode:"first"|"third";onNav:(v:{x:number;z:number;yaw:number;tx:number;tz:number})=>void}) {
  const {camera}=useThree();
  const entity=useRef(new THREE.Vector3(0,1.3,-15));
  const player=useRef(new THREE.Vector3(0,1.65,13));
  const yaw=useRef(0),pitch=useRef(0),lastNav=useRef(0),avatar=useRef<THREE.Group>(null);
  const keys=useRef<Record<string,boolean>>({});
  const collected=useRef([false,false]);
  const collectedCards=useRef([false,false,false]);
  const noisePosition=useRef(new THREE.Vector3(0,0,13)),noiseUntil=useRef(0),lastNoise=useRef(0),patrolIndex=useRef(0);
  const poweredRef=useRef(powered),cellsRef=useRef(cells),cardsRef=useRef(cards),activeRef=useRef(active);
  const lastHint=useRef(0),lastInteract=useRef(false),lamp=useRef<THREE.SpotLight>(null),flashTarget=useRef<THREE.Object3D>(null),powerStartedAt=useRef(0),hidden=useRef(false);
  const joystick=useRef({x:0,y:0}),lookDelta=useRef({x:0,y:0});
  const [lightOn,setLightOn]=useState(true),[doors,setDoors]=useState([false,false,false,false,false,false]);
  const doorsRef=useRef(doors);
  useEffect(()=>{doorsRef.current=doors;},[doors]);
  useEffect(()=>{if(lamp.current&&flashTarget.current){lamp.current.target=flashTarget.current;lamp.current.target.updateMatrixWorld();}},[]);
  useEffect(()=>{poweredRef.current=powered;},[powered]);
  useEffect(()=>{cellsRef.current=cells;},[cells]);
  useEffect(()=>{cardsRef.current=cards;},[cards]);
  useEffect(()=>{activeRef.current=active;},[active]);
  useEffect(()=>{
    const down=(e:KeyboardEvent)=>{if(!keys.current[e.code]&&e.code==="KeyF")setLightOn(v=>!v);keys.current[e.code]=true;};
    const up=(e:KeyboardEvent)=>{keys.current[e.code]=false;};
    window.addEventListener("keydown",down);window.addEventListener("keyup",up);
    return()=>{window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);};
  },[]);
  useEffect(()=>{
    const onJoystick=(event:Event)=>{
      const detail=(event as CustomEvent<{x:number;y:number}>).detail;
      joystick.current.x=detail?.x??0;
      joystick.current.y=detail?.y??0;
    };
    const onLook=(event:Event)=>{
      const detail=(event as CustomEvent<{x:number;y:number}>).detail;
      if(!detail)return;
      yaw.current-=detail.x*0.004;
      pitch.current=THREE.MathUtils.clamp(pitch.current-detail.y*0.004,-Math.PI/2+0.08,Math.PI/2-0.08);
    };
    window.addEventListener("blackout:joystick",onJoystick);
    window.addEventListener("blackout:look",onLook);
    return()=>{
      window.removeEventListener("blackout:joystick",onJoystick);
      window.removeEventListener("blackout:look",onLook);
    };
  },[camera]);
  useFrame((_,delta)=>{
    if(!activeRef.current)return;
    const dt=Math.min(delta,.05),forward=new THREE.Vector3(-Math.sin(yaw.current),0,-Math.cos(yaw.current));
    const right=new THREE.Vector3(Math.cos(yaw.current),0,-Math.sin(yaw.current)),move=new THREE.Vector3();
    if(keys.current.KeyW||keys.current.ArrowUp)move.add(forward);
    if(keys.current.KeyS||keys.current.ArrowDown)move.sub(forward);
    if(keys.current.KeyD||keys.current.ArrowRight)move.add(right);
    if(keys.current.KeyA||keys.current.ArrowLeft)move.sub(right);
    move.addScaledVector(forward,joystick.current.y);move.addScaledVector(right,joystick.current.x);
    if(move.lengthSq()>0){const inputStrength=Math.min(1,move.length());const running=!!(keys.current.ShiftLeft||keys.current.ShiftRight);move.normalize().multiplyScalar((keys.current.KeyC?3.6:(running?12:8.5))*dt*inputStrength);if(running&&!keys.current.KeyC&&performance.now()-lastNoise.current>850){noisePosition.current.copy(player.current);noiseUntil.current=performance.now()+4200;lastNoise.current=performance.now();}const next=player.current.clone().add(move);const crossedLeft=player.current.x>-4.55&&next.x<=-4.55,crossedRight=player.current.x<4.55&&next.x>=4.55;const doorZ=[-4,3.5,11],doorIndex=doorZ.findIndex(z=>Math.abs(next.z-z)<1.65);const doorOpen=doorIndex>=0&&doorsRef.current[(crossedLeft?0:3)+doorIndex];if((crossedLeft||crossedRight)&&!doorOpen)next.x=player.current.x;player.current.copy(next);}
    player.current.x=THREE.MathUtils.clamp(player.current.x,-12.7,12.7);
    player.current.z=THREE.MathUtils.clamp(player.current.z,-17.2,17.2);
    if(cameraMode==="first"){camera.position.copy(player.current);camera.rotation.order="YXZ";camera.rotation.y=yaw.current;camera.rotation.x=pitch.current;}
    else {camera.position.set(player.current.x+Math.sin(yaw.current)*4.2,player.current.y+2.25,player.current.z+Math.cos(yaw.current)*4.2);camera.lookAt(player.current.x,player.current.y+0.65,player.current.z);}
    if(avatar.current){avatar.current.position.set(player.current.x,0,player.current.z);avatar.current.rotation.y=yaw.current;}
    if(lamp.current&&flashTarget.current){
      const direction=new THREE.Vector3(-Math.sin(yaw.current)*Math.cos(pitch.current),Math.sin(pitch.current),-Math.cos(yaw.current)*Math.cos(pitch.current)).normalize();
      const origin=camera.position.clone().addScaledVector(direction,.25);
      lamp.current.position.copy(origin);
      flashTarget.current.position.copy(origin).addScaledVector(direction,18);
      lamp.current.intensity=lightOn?42:0;
    }
    const targets:[[number,number,number],[number,number,number]]=[[-6,1.2,-4],[6,1.2,-11]];
    targets.forEach((p,i)=>{if(!collected.current[i]&&player.current.distanceTo(new THREE.Vector3(...p))<1.65){collected.current[i]=true;setCells(Math.min(2,cellsRef.current+1));}});
    const cardSpots:[[number,number,number],[number,number,number],[number,number,number]]=[[-1.8,1.1,7],[1.8,1.1,-1],[0,1.1,12]];
    cardSpots.forEach((p,i)=>{if(!collectedCards.current[i]&&player.current.distanceTo(new THREE.Vector3(...p))<1.6){collectedCards.current[i]=true;setCards(Math.min(3,cardsRef.current+1));setHint(["SECURITY KEYCARD ACQUIRED","MEDICAL KEYCARD ACQUIRED","STORAGE KEYCARD ACQUIRED"][i]);}});
    const gd=player.current.distanceTo(new THREE.Vector3(0,0,-9)),ed=player.current.distanceTo(new THREE.Vector3(0,0,-15.4));
    const hideSpots=[new THREE.Vector3(-10.7,0,5.2),new THREE.Vector3(10.7,0,5.2)];
    const hideIndex=hideSpots.findIndex(p=>player.current.distanceTo(p)<2.5);
    const interact=!!keys.current.KeyE;
    const doorPositions=[-1,1].flatMap(side=>[-4,3.5,11].map(z=>new THREE.Vector3(side*4.55,1.5,z)));
    const nearbyDoor=doorPositions.findIndex(p=>player.current.distanceTo(p)<2.7);
    if(interact&&!lastInteract.current){
      if(nearbyDoor>=0){const requiredCard=nearbyDoor===0?1:nearbyDoor===2?2:nearbyDoor===4?3:0;if(requiredCard>cardsRef.current){setHint(requiredCard===1?"SECURITY ROOM LOCKED. FIND THE SECURITY KEYCARD.":requiredCard===2?"MEDICAL ROOM LOCKED. FIND THE MEDICAL KEYCARD.":"STORAGE ROOM LOCKED. FIND THE STORAGE KEYCARD.");}else{setDoors(prev=>prev.map((v,i)=>i===nearbyDoor?!v:v));noisePosition.current.copy(player.current);noiseUntil.current=performance.now()+2600;setHint(doorsRef.current[nearbyDoor]?"DOOR CLOSING":"DOOR OPENING. SOUND MAY ATTRACT IT.");}}
      else if(hidden.current){hidden.current=false;window.dispatchEvent(new CustomEvent("blackout:hidden",{detail:false}));setHint("YOU LEFT COVER. KEEP MOVING.");}
      else if(hideIndex>=0){hidden.current=true;window.dispatchEvent(new CustomEvent("blackout:hidden",{detail:true}));setHint("HIDDEN. THE ENTITY CANNOT SEE YOU. PRESS USE TO LEAVE.");}
      else if(gd<2.8&&cellsRef.current>=2&&!poweredRef.current){powerStartedAt.current=performance.now();setHint("POWER RESTORED. RUN TO THE EXIT!");window.dispatchEvent(new CustomEvent("blackout:power"));}
      else if(gd<2.8&&cellsRef.current<2)setHint("THE GENERATOR NEEDS TWO POWER CELLS.");
      else if(ed<3&&poweredRef.current)setStatus("escaped");
      else if(ed<3)setHint("EXIT LOCKED. RESTORE FACILITY POWER FIRST.");
    }
    lastInteract.current=interact;
    const now=performance.now();
    const patrol=[new THREE.Vector3(0,0,-14),new THREE.Vector3(8,0,-7),new THREE.Vector3(0,0,2),new THREE.Vector3(-8,0,8),new THREE.Vector3(0,0,14)];
    const investigating=now<noiseUntil.current&&!hidden.current;
    const destination=poweredRef.current&&!hidden.current?player.current:investigating?noisePosition.current:patrol[patrolIndex.current];
    const direction=destination.clone().sub(entity.current);direction.y=0;const distance=direction.length();
    if(distance<1.1&&!poweredRef.current&&!investigating)patrolIndex.current=(patrolIndex.current+1)%patrol.length();
    const grace=poweredRef.current&&now-powerStartedAt.current<2200;
    if(distance>.12&&!grace&&!hidden.current){const speed=poweredRef.current?(keys.current.KeyC?0.72:(distance>8?1.65:1.35)):investigating?1.35:.72;entity.current.add(direction.normalize().multiplyScalar(dt*speed));}
    if(!hidden.current&&!grace&&distance<1.15&&(poweredRef.current||investigating))setStatus("caught");
    if(now-lastNav.current>120){const target=poweredRef.current?{x:0,z:-15.4}:cellsRef.current>=2?{x:0,z:-9}:(!collected.current[0]?{x:-6,z:-4}:{x:6,z:-11});onNav({x:player.current.x,z:player.current.z,yaw:yaw.current,tx:target.x,tz:target.z});lastNav.current=now;}
    if(now-lastHint.current>450){if(hidden.current)setHint("HIDDEN. PRESS USE TO LEAVE COVER");else if(nearbyDoor>=0)setHint(doorsRef.current[nearbyDoor]?"PRESS USE TO CLOSE THE DOOR":"PRESS USE TO OPEN THE DOOR");else if(keys.current.KeyC)setHint("CROUCHING. MOVE QUIETLY.");else if(hideIndex>=0)setHint("PRESS USE TO HIDE IN THE LOCKER");else if(gd<2.8&&!poweredRef.current)setHint(cellsRef.current>=2?"PRESS E TO RESTORE POWER":"FIND THE TWO POWER CELLS");else if(ed<3)setHint(poweredRef.current?"PRESS E TO ESCAPE":"EXIT LOCKED");else setHint("FIND THE POWER CELLS");lastHint.current=now;}
  });
  return <>
    <color attach="background" args={["#050709"]}/><fog attach="fog" args={["#080c10",7,28]}/>
    <ambientLight intensity={.16}/><directionalLight position={[4,8,3]} intensity={.2}/>
    <spotLight ref={lamp} position={[0,1.6,0]} color="#e3f3ff" intensity={42} distance={28} angle={0.43} penumbra={0.62} decay={1.35} castShadow/><object3D ref={flashTarget}/>
    <Facility powered={powered} doors={doors}/><PowerCell position={[-6,1.2,-4]} collected={collected.current[0]}/><PowerCell position={[6,1.2,-11]} collected={collected.current[1]}/>
    {cards<0?null:null}
    {[[ -1.8,1.1,7],[1.8,1.1,-1],[0,1.1,12]].map((p,i)=>!collectedCards.current[i]&&<group key={i} position={p as [number,number,number]}><mesh rotation={[.3,.6,0]}><boxGeometry args={[.48,.08,.32]}/><meshStandardMaterial color={i===0?"#e7c65c":i===1?"#6ca9e8":"#80d6a2"} emissive={i===0?"#8a6b22":i===1?"#244f8a":"#286b45"} emissiveIntensity={1.2} metalness={.6}/></mesh><pointLight color={i===0?"#e7c65c":i===1?"#6ca9e8":"#80d6a2"} intensity={.45} distance={2}/></group>)}
    <Entity position={entity}/><group ref={avatar} visible={cameraMode==="third"}><mesh position={[0,1.05,0]}><capsuleGeometry args={[.32,.75,4,8]}/><meshStandardMaterial color="#b9c3c8" roughness={.8}/></mesh><mesh position={[0,1.85,0]}><sphereGeometry args={[.24,12,12]}/><meshStandardMaterial color="#d7c3aa" roughness={.9}/></mesh><mesh position={[0,.45,0]}><boxGeometry args={[.52,.18,.42]}/><meshStandardMaterial color="#303a40"/></mesh></group><Stars radius={65} depth={30} count={500} factor={2} fade speed={.2}/>
  </>;
}
export default function Game() {
  const [status,setStatus]=useState<GameStatus>("briefing"),[cells,setCells]=useState(0),[powered,setPowered]=useState(false),[cards,setCards]=useState(0),[hint,setHint]=useState("FIND THE TWO POWER CELLS"),[runId,setRunId]=useState(0),[isHidden,setIsHidden]=useState(false),[cameraMode,setCameraMode]=useState<"first"|"third">("first"),[nav,setNav]=useState({x:0,z:13,yaw:0,tx:-6,tz:-4});
  const joystickPointer=useRef<number|null>(null),joystickOrigin=useRef({x:0,y:0}),lookPointer=useRef<number|null>(null),lastLook=useRef({x:0,y:0});
  const emitKey=(code:string,down:boolean)=>{window.dispatchEvent(new KeyboardEvent(down?"keydown":"keyup",{code,bubbles:true}));};
  const updateJoystick=(e:React.PointerEvent<HTMLDivElement>)=>{const rawX=e.clientX-joystickOrigin.current.x,rawY=e.clientY-joystickOrigin.current.y;const length=Math.max(1,Math.hypot(rawX,rawY)),scale=Math.min(1,38/length),dx=rawX*scale,dy=rawY*scale;const knob=e.currentTarget.querySelector("span") as HTMLSpanElement|null;if(knob)knob.style.transform=`translate(${dx}px,${dy}px)`;window.dispatchEvent(new CustomEvent("blackout:joystick",{detail:{x:dx/38,y:-dy/38}}));};
  const resetJoystick=()=>{joystickPointer.current=null;window.dispatchEvent(new CustomEvent("blackout:joystick",{detail:{x:0,y:0}}));const knob=document.querySelector(".mobile-joystick span") as HTMLSpanElement|null;if(knob)knob.style.transform="translate(0,0)";};
  useEffect(()=>{const release=(event:PointerEvent)=>{if(joystickPointer.current===event.pointerId)resetJoystick();};const clear=()=>{resetJoystick();emitKey("ShiftLeft",false);emitKey("KeyE",false);};window.addEventListener("pointerup",release);window.addEventListener("pointercancel",release);window.addEventListener("blur",clear);document.addEventListener("visibilitychange",clear);return()=>{window.removeEventListener("pointerup",release);window.removeEventListener("pointercancel",release);window.removeEventListener("blur",clear);document.removeEventListener("visibilitychange",clear);};},[]);
  useEffect(()=>{const power=()=>setPowered(true);const hide=(e:Event)=>setIsHidden(!!(e as CustomEvent<boolean>).detail);window.addEventListener("blackout:power",power);window.addEventListener("blackout:hidden",hide);return()=>{window.removeEventListener("blackout:power",power);window.removeEventListener("blackout:hidden",hide);};},[]);
  const start=useCallback(()=>{setRunId(v=>v+1);setStatus("playing");setCells(0);setPowered(false);setCards(0);setIsHidden(false);setHint("FIND THE TWO POWER CELLS");},[]);
  const active=status==="playing";
  return <main className="game-shell">
    <div className="topbar"><div className="brand"><span className="brand-mark">B</span><div><strong>PROJECT: BLACKOUT</strong><small>CONTAINMENT FACILITY // SECTOR 07</small></div></div><div className="top-status"><span className="live-dot"/> SYSTEM {powered?"ONLINE":"OFFLINE"}</div></div>
    <section className="viewport">
      <Canvas key={runId} camera={{position:[0,1.65,13],fov:76}} shadows dpr={[1,1.6]}><Suspense fallback={null}><World powered={powered} cells={cells} setCells={setCells} cards={cards} setCards={setCards} setStatus={setStatus} setHint={setHint} active={active} cameraMode={cameraMode} onNav={setNav}/></Suspense></Canvas>
      {active&&<><div className="touch-look" onPointerDown={e=>{lookPointer.current=e.pointerId;lastLook.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId);}} onPointerMove={e=>{if(lookPointer.current!==e.pointerId)return;const dx=e.clientX-lastLook.current.x,dy=e.clientY-lastLook.current.y;lastLook.current={x:e.clientX,y:e.clientY};window.dispatchEvent(new CustomEvent("blackout:look",{detail:{x:dx,y:dy}}));}} onPointerUp={()=>{lookPointer.current=null;}} onPointerCancel={()=>{lookPointer.current=null;}} />
      <div className="mobile-joystick" onPointerDown={e=>{e.preventDefault();e.stopPropagation();joystickPointer.current=e.pointerId;const r=e.currentTarget.getBoundingClientRect();joystickOrigin.current={x:r.left+r.width/2,y:r.top+r.height/2};e.currentTarget.setPointerCapture(e.pointerId);updateJoystick(e);}} onPointerMove={e=>{if(joystickPointer.current===e.pointerId){e.preventDefault();updateJoystick(e);}}} onPointerUp={e=>{e.preventDefault();resetJoystick();}} onPointerCancel={()=>resetJoystick()} onLostPointerCapture={()=>{joystickPointer.current=null;window.dispatchEvent(new CustomEvent("blackout:joystick",{detail:{x:0,y:0}}));}}><span/></div>
      <div className="mobile-actions"><button onPointerDown={()=>emitKey("ShiftLeft",true)} onPointerUp={()=>emitKey("ShiftLeft",false)} onPointerCancel={()=>emitKey("ShiftLeft",false)}>RUN</button><button onPointerDown={()=>emitKey("KeyE",true)} onPointerUp={()=>emitKey("KeyE",false)} onPointerCancel={()=>emitKey("KeyE",false)}>USE</button><button onClick={()=>{emitKey("KeyF",true);emitKey("KeyF",false);}}>LIGHT</button><button onPointerDown={()=>emitKey("KeyC",true)} onPointerUp={()=>emitKey("KeyC",false)} onPointerCancel={()=>emitKey("KeyC",false)}>CROUCH</button></div>
      <div className="camera-switch"><button onClick={()=>setCameraMode(v=>v==="first"?"third":"first")}>{cameraMode==="first"?"THIRD PERSON":"FIRST PERSON"}</button></div><div className="mini-map"><div className="map-label">SECTOR MAP</div><div className="map-grid"><i className="map-cell cell-a"/><i className="map-cell cell-b"/><i className="map-generator"/><i className="map-exit"/><i className="map-player" style={{left:`${((nav.x+14)/28)*100}%`,top:`${((nav.z+19)/38)*100}%`,transform:`translate(-50%,-50%) rotate(${nav.yaw*180/Math.PI}deg)`}}/><i className="map-target" style={{left:`${((nav.tx+14)/28)*100}%`,top:`${((nav.tz+19)/38)*100}%`}}/></div><div className="map-legend">YOU · OBJECTIVE</div></div><div className="nav-arrow" style={{transform:`translateX(-50%) rotate(${Math.atan2(nav.tx-nav.x,nav.z-nav.tz)*180/Math.PI-nav.yaw*180/Math.PI}deg)`}}>▲</div><div className="crosshair">+</div><div className="hud-left"><div className="hud-label">PRIMARY OBJECTIVE</div><div className="objective">{powered?"REACH THE EXTRACTION DOOR":"RESTORE EMERGENCY POWER"}</div><div className="cell-count"><span className="cell-icon">◆</span> POWER CELLS <b>{cells}/2</b></div><div className="cell-count"><span className="cell-icon">▣</span> KEYCARDS <b>{cards}/3</b></div></div><div className="hud-right"><div className="hud-label">THREAT LEVEL</div><div className={isHidden?"threat safe":powered?"threat high":"threat"}>{isHidden?"HIDDEN":powered?"CRITICAL":"DORMANT"}</div><div className="hud-label second">FLASHLIGHT <b>F</b></div></div><div className="interaction-hint">{hint}</div><div className="bottom-hud"><span>W A S D <i>MOVE</i></span><span>SHIFT <i>RUN</i></span><span>C <i>CROUCH</i></span><span>E <i>INTERACT</i></span><span>F <i>LIGHT</i></span><span>CLICK <i>LOOK</i></span></div></>}
      {status==="briefing"&&<div className="overlay"><div className="briefing-card"><div className="eyebrow">INCIDENT REPORT 07-19 // CLASSIFIED</div><h1>THE LIGHTS<br/><em>WENT OUT.</em></h1><p>Something is moving inside the facility. Emergency power is down. Find two power cells, restart the generator, and reach the extraction door.</p><div className="mission-list"><span>01 <b>LOCATE TWO POWER CELLS</b></span><span>02 <b>COLLECT THREE KEYCARDS</b></span><span>03 <b>RESTORE POWER & EXTRACT</b></span></div><button className="primary-button" onClick={start}>ENTER FACILITY <span>→</span></button><div className="fineprint">HEADPHONES RECOMMENDED · EXPLORE THE SIDE ROOMS</div></div></div>}
      {(status==="escaped"||status==="caught")&&<div className="overlay"><div className="briefing-card result-card"><div className="eyebrow">FACILITY LOG // RUN COMPLETE</div><h1>{status==="escaped"?"YOU MADE IT.":"IT FOUND YOU."}</h1><p>{status==="escaped"?"Extraction successful. The incident is not over.":"Your signal has been lost. The facility remains sealed."}</p><button className="primary-button" onClick={start}>PLAY AGAIN <span>↻</span></button></div></div>}
    </section>
    <footer className="footer"><span>BLACKOUT PROTOCOL <b>v0.1.0</b></span><span>ALL SIGNALS LOST // DO NOT ENTER ALONE</span><span>© 2026 PROJECT BLACKOUT</span></footer>
  </main>;
}
