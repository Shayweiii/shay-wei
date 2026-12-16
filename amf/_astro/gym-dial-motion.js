function easeBetween(a,b,t) {
  const u=Math.max(0,Math.min(1,(t-a)/(b-a)));
  return u*u*(3-2*u);
}

export function createDialMotion(E,disc,dock,pivot,coverage) {
  // The bottom ring of the dock sits 0.9 mm above its model origin.
  const seated=new E.Vector3(0,-.00391-.0009,0), level=new E.Quaternion();
  return (t,curve)=>{
    disc.visible=t>0 && t<=6;
    if(!disc.visible) return;
    // Ease out of the cover transform before the old cup track lifts and tilts.
    if(t>2) {
      const settle=easeBetween(2,3,t);
      dock.position.lerp(seated,settle);
      dock.quaternion.slerp(level,settle);
      dock.position.y+=(-.0307252-seated.y)*easeBetween(5.33,5.56,t);
    }
    dock.visible=t<5.56;
    disc.position.copy(pivot).applyQuaternion(dock.quaternion).add(dock.position);
    disc.quaternion.copy(dock.quaternion);
    disc.scale.setScalar(1);
    for(const mesh of disc.children) mesh.needsClipping=t<4;
    coverage.value=1-easeBetween(.5,1.36,curve);
    disc.visible=coverage.value>.0001;
  };
}
