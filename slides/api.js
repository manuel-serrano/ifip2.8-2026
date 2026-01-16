/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/api.js                */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Fri Jan 16 13:57:41 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Circuit compilation api                                          */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "@hop/hopimpress";
import * as circuit from "@hop/hiphop/doc/circuit/circuit.mjs";
import { svg } from "@hop/hiphop/doc/circuit/svg.mjs";
export { api };

/*---------------------------------------------------------------------*/
/*    api ...                                                          */
/*---------------------------------------------------------------------*/
const api = <impress.slide title="API">
   <div class="title">Circuit API</div>
   <div class="svgcontainer">
   ${svg({}, circuit.named({ name: "", wire: true }, 0, 0))}
   </div>
   <span step="1"/>
</impress.slide>
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
api.css = <style>
div.svgcontainer {
   width: 23%;
}

[data-step="1"] svg .susp,
[data-step="1"] svg .kill,
[data-step="1"] svg .k2,
[data-step="1"] svg .etc {
   opacity: 0.1;
   transition: 1s all;
}
</style>;
