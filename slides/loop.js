/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/loop.js               */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Mon Feb 16 08:38:58 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Loop                                                             */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "@hop/hopimpress";
import * as circuit from "@hop/hiphop/doc/circuit/circuit.mjs";
import { svg } from "@hop/hiphop/doc/circuit/svg.mjs";
export { loop };

/*---------------------------------------------------------------------*/
/*    loop ...                                                         */
/*---------------------------------------------------------------------*/
const loop = <impress.slide title="Loop">
   <div class="circuit-title"><div class="terse"><span class="mathfont">p<span class="loop">*</span></span></div></div>
   <div class="svgcontainer">
      ${svg({}, circuit.loop({ box: true }, "P", "Q"))}
   </div>
</impress.slide>
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
loop.css = <style>
div.svgcontainer {
   width: 50%;
}

svg .susp, svg .kill, svg .k2, svg .etc {
   opacity: 0.3;
}
</style>;
