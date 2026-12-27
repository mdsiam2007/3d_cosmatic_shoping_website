export default function Loading(){
 return <div className="wrap pagepad" aria-label="Loading">
  <div className="skel-line" style={{width:190}}/>
  <div className="skel-line big"/>
  <div className="skel-line" style={{width:"min(460px,80%)"}}/>
  <div className="grid products" style={{marginTop:26}}>
   {Array.from({length:8}).map((_,i)=><div className="skeletoncard" key={i}><i/><b/><span/><span className="short"/></div>)}
  </div>
 </div>;
}
