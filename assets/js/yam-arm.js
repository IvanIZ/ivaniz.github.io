/*!
 * YAM / homepage companion for Ninghan Zhong
 * Original 2.5D SVG artwork, zero external dependencies.
 * Only runs on the homepage (.nz-home). No page content or media manipulation.
 * Drop this file at assets/js/yam-arm.js and load with defer.
 */
(() => {
  "use strict";

  const home = document.querySelector(".nz-home");
  if (!home || document.getElementById("nz-yam-scene")) return;

  const SETTINGS = {
    width: 266, height: 320, minGutter: 142, maxWidth: 270, gap: 12,
    shoulder: {x:84, y:244}, upper:78, forearm:83, tool:68,
    count: 3, startX:156, endX:222, floor:288, blockHeight:12,
    rest: {x:190, y:164, angle:15, open:.6}
  };
  const ARM_SVG = `
<g id="yam-arm">
    <g id="yam-base" data-component="mounting-plate">
      <path class="yam-dark" fill="#343638" d="M58 280h52l7 4v5H51v-5z"/>
      <path class="yam-mid" fill="#5e6060" d="M58 280h52l7 4H51z"/>
    </g>
    <g id="yam-base-yaw" data-joint="base-yaw" transform="translate(84 280)">
      <path class="yam-dark" fill="#343638" d="M-15-31h30V0Q0 6-15 0z"/>
      <path class="yam-mid" fill="#5e6060" d="M-15-31h10V2L-15 0z"/>
      <ellipse class="yam-mid" fill="#5e6060" cy="-31" rx="15" ry="4.5"/>
      <g id="yam-shoulder" data-joint="shoulder" transform="translate(0 -36) rotate(-118.649)">
        <g id="yam-shoulder-housing">
          <path class="yam-dark" fill="#343638" d="M-18-11-10-20H9l12 10v19L8 19h-19L-19 8z"/>
          <path class="yam-mid" fill="#5e6060" d="M-18-11-10-20H9l12 10-10 1-21-4z"/>
          <circle class="yam-dark" fill="#343638" r="13"/>
        </g>
        <g id="yam-upper-arm" data-component="white-upper-link">
          <path class="yam-dark" fill="#343638" d="M9-12h10v24H9z"/>
          <path class="yam-shell-side" fill="#b6b7b2" d="M17-12h50l10 6v14l-10 6H17L11 8V-6z"/>
          <path class="yam-shell" fill="#efeee9" d="M17-12h50l10 6-8 10H17l-6-6v-4z"/>
          <path class="yam-shell-top" fill="#fbfaf6" d="M17-12h50l10 6H20l-9 4v-4z"/>
        </g>
        <g id="yam-elbow" data-joint="elbow" transform="translate(78 0) rotate(98.089)">
          <g id="yam-elbow-housing">
            <path class="yam-dark" fill="#343638" d="M-15-9-8-17H9l10 9v16l-11 9H-8l-10-8z"/>
            <path class="yam-mid" fill="#5e6060" d="M-15-9-8-17H9l10 9-11 1-16-3z"/>
            <circle class="yam-dark" fill="#343638" r="11"/>
          </g>
          <g id="yam-forearm" data-component="white-forearm-link">
            <path class="yam-dark" fill="#343638" d="M9-11h11v23H9z"/>
            <path class="yam-shell-side" fill="#b6b7b2" d="M17-11h55l11 6v13l-10 5H17l-6-5V-5z"/>
            <path class="yam-shell" fill="#efeee9" d="M17-11h55l11 6-9 9H17l-6-6v-3z"/>
            <path class="yam-shell-top" fill="#fbfaf6" d="M17-11h55l11 6H20l-9 4v-4z"/>
          </g>
          <g id="yam-wrist-pitch" data-joint="wrist-pitch" transform="translate(83 0) rotate(35.560)">
            <g id="yam-wrist-yoke">
              <path class="yam-dark" fill="#343638" d="M-13-11-5-15H9l12 8v17l-9 6H-6l-9-9z"/>
              <path class="yam-mid" fill="#5e6060" d="M-13-11-5-15H9l12 8-12 3-14-6z"/>
              <path class="yam-dark" fill="#343638" d="M10 2l6-28h8L22 6z"/>
            </g>
            <g id="yam-wrist-upright" data-component="raised-wrist-motor" transform="translate(20 -18)">
              <path class="yam-dark" fill="#343638" d="M-11-23h22V0Q0 5-11 0z"/>
              <path class="yam-mid" fill="#5e6060" d="M-11-23h7V2L-11 0z"/>
              <ellipse class="yam-mid" fill="#5e6060" cy="-23" rx="11" ry="3.5"/>
            </g>
            <g id="yam-wrist-roll" data-joint="wrist-roll" transform="translate(20 0)">
              <g id="yam-horizontal-wrist" data-component="horizontal-wrist-motor">
                <path class="yam-dark" fill="#343638" d="M0-10h20q6 0 6 10t-6 10H0z"/>
                <ellipse class="yam-mid" fill="#5e6060" rx="4" ry="10"/>
                <path class="yam-mid" fill="#5e6060" d="M3-10h17l3 5H4z"/>
              </g>
              <g id="yam-tool" data-joint="tool" transform="translate(23 0)">
                <g id="yam-gripper-palm" data-component="gripper-mount">
                  <path class="yam-dark" fill="#343638" d="M-3-11 6-13 10-8V8l-4 5-9-2z"/>
                </g>
                <g id="yam-jaw-far" data-joint="jaw-far" transform="translate(5 -6) rotate(-13)">
                  <path class="yam-dark" fill="#343638" fill-rule="evenodd" d="M-3-6 9-8 25 1v6L2 5zM6-2 17 2 7 2z"/>
                  <path class="yam-mid" fill="#5e6060" d="M-3-6 9-8 25 1H20L9-4 1-3z"/>
                </g>
                <g id="yam-jaw-near" data-joint="jaw-near" transform="translate(5 6) rotate(13)">
                  <path class="yam-dark" fill="#343638" fill-rule="evenodd" d="M-3 6 9 8 25-1v-6L2-5zM6 2 17-2 7-2z"/>
                  <path class="yam-mid" fill="#5e6060" d="M-3 6 9 8 25-1h-5L9 4 1 3z"/>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>

`;

  // Namespaced selectors are confined to the decorative SVG.
  const style = document.createElement("style");
  style.id = "nz-yam-style";
  style.textContent = `
    #nz-yam-scene {position:fixed; z-index:3; display:none; pointer-events:none;
      user-select:none; margin:0; padding:0; line-height:0; overflow:hidden;}
    #nz-yam-scene svg {display:block; width:100%; height:auto; overflow:hidden;}
    #nz-yam-scene .yam-token-front { fill:#a6505e; }
    #nz-yam-scene .yam-token-side { fill:#7f3745; }
    #nz-yam-scene .yam-token-top { fill:#c77b85; }
    html[data-theme="dark"] #nz-yam-scene .yam-dark {fill:#666565;}
    html[data-theme="dark"] #nz-yam-scene .yam-mid {fill:#929091;}
    html[data-theme="dark"] #nz-yam-scene .yam-shell-side {fill:#b9b6b0;}
    html[data-theme="dark"] #nz-yam-scene .yam-shell {fill:#e6e2dd;}
    html[data-theme="dark"] #nz-yam-scene .yam-shell-top {fill:#f4f0eb;}
    html[data-theme="dark"] #nz-yam-scene .yam-token-front {fill:#d3818d;}
    html[data-theme="dark"] #nz-yam-scene .yam-token-side {fill:#a55764;}
    html[data-theme="dark"] #nz-yam-scene .yam-token-top {fill:#eca3ad;}
  `;
  document.head.appendChild(style);

  const scene = document.createElement("div");
  scene.id = "nz-yam-scene";
  scene.setAttribute("aria-hidden", "true");
  // No hit area, buttons, text, shadows, or additional layout elements.
  // Three toy blocks are original SVG props, never actual website content.
  const tokenMarkup = Array.from({length:SETTINGS.count}, (_,i) => `
    <g id="yam-token-${i}" class="yam-token">
      <path class="yam-token-front" fill="#a6505e" d="M-7-6H5V6H-7z"/>
      <path class="yam-token-side" fill="#7f3745" d="M5-6 9-8V4L5 6z"/>
      <path class="yam-token-top" fill="#c77b85" d="M-7-6-3-8H9L5-6z"/>
    </g>`).join("");
  scene.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 ${SETTINGS.width} ${SETTINGS.height}"
      focusable="false" aria-hidden="true">
      <g id="yam-props-back">${tokenMarkup}</g>
      ${ARM_SVG}
    </svg>`;
  document.body.appendChild(scene);

  const svg = scene.querySelector("svg");
  const find = id => svg.querySelector("#" + id);
  const joints = {
    shoulder: find("yam-shoulder"), elbow: find("yam-elbow"),
    wrist: find("yam-wrist-pitch"),
    far: find("yam-jaw-far"), near: find("yam-jaw-near")
  };
  const blocks = Array.from({length:SETTINGS.count}, (_,i)=>find("yam-token-"+i));

  const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
  const lerp = (a,b,t)=>a+(b-a)*t;
  const ease = t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
  const radians = deg=>deg*Math.PI/180;
  const degrees = rad=>rad*180/Math.PI;
  const round = n=>Math.round(n*1000)/1000;

  // Position the midpoint of the two jaw tips using planar two-link IK.
  // The wrist holds a chosen angle; all geometry stays in nested SVG groups.
  const solveIK = target => {
    const {shoulder,upper,forearm,tool} = SETTINGS;
    const phi = radians(target.angle);
    let dx=target.x-tool*Math.cos(phi)-shoulder.x;
    let dy=target.y-tool*Math.sin(phi)-shoulder.y;
    const d=Math.hypot(dx,dy);
    const safeD=clamp(d,Math.abs(upper-forearm)+2,upper+forearm-2);
    if(d>1e-6){dx*=safeD/d;dy*=safeD/d;}
    else {dx=0;dy=-safeD;}
    const c=clamp((dx*dx+dy*dy-upper*upper-forearm*forearm)/(2*upper*forearm),-1,1);
    const q2=Math.acos(c);
    const q1=Math.atan2(dy,dx)-Math.atan2(forearm*Math.sin(q2),upper+forearm*Math.cos(q2));
    // q1 uses the elbow-up branch, yielding the characteristic bent silhouette.
    const q3=phi-q1-q2;
    return {
      shoulder:degrees(q1), elbow:degrees(q2), wrist:degrees(q3),
      x:shoulder.x+dx+tool*Math.cos(phi),
      y:shoulder.y+dy+tool*Math.sin(phi)
    };
  };

  const applyArm = pose => {
    const q=solveIK(pose);
    joints.shoulder.setAttribute("transform","translate(0 -36) rotate("+round(q.shoulder)+")");
    joints.elbow.setAttribute("transform","translate(78 0) rotate("+round(q.elbow)+")");
    joints.wrist.setAttribute("transform","translate(83 0) rotate("+round(q.wrist)+")");
    const spread=round(2+clamp(pose.open,0,1)*24);
    joints.far.setAttribute("transform","translate(5 -6) rotate("+(-spread)+")");
    joints.near.setAttribute("transform","translate(5 6) rotate("+spread+")");
    return q;
  };

  const setBlock=(i,x,y,angle=0) => {
    blocks[i].setAttribute("transform",
      "translate("+round(x)+" "+round(y)+") rotate("+round(angle)+")");
  };
  const sourceY = i => SETTINGS.floor-6-(SETTINGS.count-1-i)*SETTINGS.blockHeight;
  const destinationY = i => SETTINGS.floor-6-i*SETTINGS.blockHeight;
  const blendPose = (a,b,t) => ({
    x:lerp(a.x,b.x,t), y:lerp(a.y,b.y,t),
    angle:lerp(a.angle,b.angle,t), open:lerp(a.open,b.open,t)
  });

  // The entire sequence is a pure function of scroll progress.
  // This makes it reversible: scroll up to undo the transfers.
  const sequence = progress => {
    const scaled=clamp(progress,0,1)*SETTINGS.count;
    const i=Math.min(SETTINGS.count-1,Math.floor(scaled));
    const t=scaled-i;
    const sy=sourceY(i), dy=destinationY(i);
    const poses=[
      [0,    SETTINGS.rest],
      [.15,  {x:SETTINGS.startX,y:sy-32,angle:78,open:1}],
      [.30,  {x:SETTINGS.startX,y:sy,angle:90,open:1}],
      [.39,  {x:SETTINGS.startX,y:sy,angle:90,open:0}],
      [.54,  {x:174,y:196,angle:68,open:0}],
      [.70,  {x:203,y:211,angle:79,open:0}],
      [.83,  {x:SETTINGS.endX,y:dy,angle:90,open:0}],
      [.91,  {x:SETTINGS.endX,y:dy,angle:90,open:1}],
      [1,    SETTINGS.rest]
    ];
    let k=0;
    while(k<poses.length-2&&t>poses[k+1][0])k++;
    const u=ease((t-poses[k][0])/(poses[k+1][0]-poses[k][0]));
    const pose=blendPose(poses[k][1],poses[k+1][1],u);
    return {i,t,pose,held:t>=.39&&t<.83,placed:t>=.83};
  };

  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible=false, needsLayout=true, scrollPosition=0, lastTime=0, frame=0;
  let pointer=null, pointerMix=0, nipStart=-Infinity, rect=null;

  // Use measured available space, not a hard-coded offset.
  // The site keeps its existing 930px centered content and all its breakpoints.
  const place = () => {
    const vw=document.documentElement.clientWidth;
    const vh=window.innerHeight;
    const contentRight=home.getBoundingClientRect().right;
    const available=vw-contentRight-2*SETTINGS.gap;
    // A short window or narrow gutter should never cause overlap with the page.
    const size=Math.min(SETTINGS.maxWidth,available,(vh-122)*SETTINGS.width/SETTINGS.height);
    visible=size>=SETTINGS.minGutter;
    scene.style.display=visible?"block":"none";
    if(!visible){rect=null;pointer=null;pointerMix=0;return;}
    const rightSpace=vw-contentRight;
    const left=contentRight+(rightSpace-size)/2;
    const footer=document.querySelector("footer");
    const footerTop=footer?footer.getBoundingClientRect().top:vh;
    const bottom=Math.max(18,vh-footerTop+12);
    const stageHeight=size*SETTINGS.height/SETTINGS.width;
    if(vh-bottom-stageHeight<65){
      visible=false;scene.style.display="none";rect=null;pointer=null;return;
    }
    scene.style.width=size+"px";
    scene.style.left=left+"px";
    scene.style.bottom=bottom+"px";
    rect=scene.getBoundingClientRect();
    needsLayout=false;
  };

  const readProgress = () => {
    const doc=document.documentElement;
    const max=Math.max(0,doc.scrollHeight-window.innerHeight);
    return max>0?clamp(window.scrollY/max,0,1):0;
  };
  const cursorPose=() => {
    if(!pointer||!rect)return null;
    const x=(pointer.x-rect.left)*SETTINGS.width/rect.width;
    const y=(pointer.y-rect.top)*SETTINGS.height/rect.height;
    if(x<0||x>SETTINGS.width||y<0||y>SETTINGS.height)return null;
    // Make it curious within its safe reach rather than covering the page.
    return {x:clamp(x,115,232),y:clamp(y,167,272),
      angle:lerp(35,90,clamp((y-170)/95,0,1)),open:.85};
  };

  // Render only the SVG, never move/reparent actual DOM content.
  const draw=(progress,hover,mix,nip) => {
    const state=sequence(progress);
    let pose=state.pose;
    if(hover&&mix>0){
      const target={...hover,open:state.held?0:hover.open};
      pose=blendPose(pose,target,mix*.92);
      // Snap at the cursor on click, then open again. A carried token remains held.
      if(!state.held)pose.open*=1-nip;
    }
    const eff=applyArm(pose);
    blocks.forEach((_,i)=>{
      if(i<state.i || (i===state.i&&state.placed)){
        setBlock(i,SETTINGS.endX,destinationY(i));
      }else if(i===state.i&&state.held){
        // Follow actual solved tool position, even when the requested pose is clamped.
        setBlock(i,eff.x,eff.y,pose.angle-90);
      }else setBlock(i,SETTINGS.startX,sourceY(i));
    });
    scene.dataset.phase=state.held?"carrying":state.placed?"placed":"ready";
    scene.dataset.progress=round(progress);
  };

  const schedule=()=>{if(!frame)frame=requestAnimationFrame(tick);};
  function tick(now){
    frame=0;
    if(needsLayout)place();
    if(!visible){lastTime=0;return;}
    const dt=lastTime?clamp(now-lastTime,1,100):16.7;lastTime=now;
    const target=reduce.matches?0:readProgress();
    const moving=Math.abs(scrollPosition-target)>.0008;
    const hover=reduce.matches?null:cursorPose();
    // Scroll owns the manipulator while progressing through a grasp.
    // If a visitor was playing with the cursor, return to the scripted pose
    // before continuing so a held token cannot teleport at a release point.
    const toMix=hover&&!moving?1:0;
    pointerMix=reduce.matches?0:lerp(pointerMix,toMix,1-Math.exp(-dt/90));
    if(Math.abs(pointerMix-toMix)<.008)pointerMix=toMix;
    if(reduce.matches)scrollPosition=0;
    else if(pointerMix<.04||!moving)scrollPosition=lerp(scrollPosition,target,1-Math.exp(-dt/95));
    if(Math.abs(scrollPosition-target)<.0008)scrollPosition=target;

    let hoverChanging=false;
    if(hover){
      if(!lastHover||pointerMix<.04)lastHover=hover;
      else{
        lastHover=blendPose(lastHover,hover,1-Math.exp(-dt/65));
        hoverChanging=Math.hypot(lastHover.x-hover.x,lastHover.y-hover.y)>.4;
        if(!hoverChanging)lastHover=hover;
      }
    }
    const elapsed=now-nipStart;
    const nip=!reduce.matches&&!moving&&elapsed>=0&&elapsed<430
      ?Math.sin(Math.PI*clamp(elapsed/430,0,1)):0;
    draw(scrollPosition,lastHover,pointerMix,nip);
    if(scrollPosition!==target||pointerMix!==toMix||hoverChanging||
       (!reduce.matches&&elapsed>=0&&elapsed<430))schedule();
    else lastTime=0;
  }
  let lastHover=null;
  const layoutAndDraw=()=>{needsLayout=true;schedule();};
  const onPointer=e=>{
    if(e.pointerType && e.pointerType!=="mouse" && e.pointerType!=="pen")return;
    if(reduce.matches||!visible||!rect)return;
    const wasInside=!!cursorPose();
    pointer={x:e.clientX,y:e.clientY};
    if(cursorPose()||wasInside)schedule();
  };
  window.addEventListener("scroll",layoutAndDraw,{passive:true});
  window.addEventListener("resize",layoutAndDraw,{passive:true});
  window.addEventListener("pointermove",onPointer,{passive:true});
  window.addEventListener("pointerdown",e=>{
    if(reduce.matches||!visible||!rect)return;
    if(e.pointerType&&e.pointerType!=="mouse"&&e.pointerType!=="pen")return;
    pointer={x:e.clientX,y:e.clientY};
    if(!cursorPose())return;
    nipStart=performance.now();schedule();
  },{passive:true});
  document.documentElement.addEventListener("pointerleave",()=>{pointer=null;schedule();},{passive:true});
  window.addEventListener("blur",()=>{pointer=null;schedule();});
  if(typeof ResizeObserver!=="undefined"){
    new ResizeObserver(layoutAndDraw).observe(home);
  }
  if(reduce.addEventListener)reduce.addEventListener("change",layoutAndDraw);
  // Keep the position consistent when the URL opens at a hash/scroll restoration.
  scrollPosition=reduce.matches?0:readProgress();
  draw(scrollPosition,null,0,0);
  place();schedule();
})();
