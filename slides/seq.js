/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/seq.js                */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Wed Jan 14 13:34:26 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Sequence                                                         */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "@hop/hopimpress";
import * as circuit from "@hop/hiphop/doc/circuit/circuit.mjs";
import { svg } from "@hop/hiphop/doc/circuit/svg.mjs";
export { seq };

/*---------------------------------------------------------------------*/
/*    seq ...                                                          */
/*---------------------------------------------------------------------*/
const seq = <impress.slide title="Sequence">
   <div class="circuit-title"><span class="mathfont">p;q</span></div>
   <div class="svgcontainer">
      ${svg({}, circuit.seq({ box: true }, "P", "Q"))}
   </div>
</impress.slide>
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
seq.css = <style>
div.svgcontainer {
   width: 45%;
}
</style>;
