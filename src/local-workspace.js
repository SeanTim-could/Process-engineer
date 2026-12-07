/* offline-workspace:start */
// The offline edition has one local workspace and no account service or login UI.
var LocalWorkspace = (() => {
  const storageKey=()=>"process-studio-offline-v1";
  return {
    enabled:false,
    Controls:()=>null,
    storageKey,
    decorate:profile=>({...profile,name:"",employeeId:""}),
    assertWorkspace:()=>{},
    isAdmin:()=>false
  };
})();

/* offline-workspace:end */
