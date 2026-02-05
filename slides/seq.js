/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/seq.js                */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Thu Feb  5 09:57:15 2026 (serrano)                */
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
   <span step="1"/>
</impress.slide>
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
seq.css = <style>
div.svgcontainer {
   width: 45%;
}

.susp,
.kill,
.k2,
.etc {
   opacity: 0.3;
}

[data-step="1"] svg .k0-to-go path,
[data-step="1"] svg .seq.go path {
   transition: 1s all;
   stroke-width: var(--active-stroke-width);
   stroke: var(--s-rule-color);
}
</style>;
