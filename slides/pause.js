/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/pause.js              */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Tue Jan 13 16:04:05 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Pause                                                            */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "@hop/hopimpress";
import * as circuit from "@hop/hiphop/doc/circuit/circuit.mjs";
import { svg } from "@hop/hiphop/doc/circuit/svg.mjs";
export { pause };

/*---------------------------------------------------------------------*/
/*    pause ...                                                        */
/*---------------------------------------------------------------------*/
const pause = <impress.slide title="Pause">
   <div class="circuit-title"><span class="mathvar">1</span></div>
   <div class="svgcontainer">
      ${svg({}, circuit.pause({ box: true }))}
   </div>
</impress.slide>
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
pause.css = <style>
div.svgcontainer {
   width: 70%;
}
</style>;
