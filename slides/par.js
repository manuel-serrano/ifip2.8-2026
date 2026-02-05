/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/par.js                */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Thu Feb  5 10:04:44 2026 (serrano)                */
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
export { par };

/*---------------------------------------------------------------------*/
/*    par ...                                                          */
/*---------------------------------------------------------------------*/
const par = <impress.slide title="Parallel">
   <div class="circuit-title"><span class="mathfont">p</span><span class="mathfontplain par">|</span><span class="mathfont">q</span></div>
   <div class="svgcontainer">
   ${svg({}, circuit.par({ synchronizer: "orig", box: true }, "P", "Q"))}
   </div>
   <span step="0-1"/>
</impress.slide>
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
par.css = <style>
div.svgcontainer {
   width: 65%;
}

.par {
   color: var(--par-color);
   font-weight: bold;
}

svg .synchronizer {
   fill: #dfdfdf;
}

svg .synchronizer path {
   stroke-dasharray: 12 6;
   stroke: #777777;
}

svg .synchronizer text {
   fill: #000000;
   font-size: 14%;
   font-weight: normal;
}

svg * {
   transition: 1s all;
}

.susp,
.kill,
.k2,
.etc {
   opacity: 0.3;
}

[data-step="0"] text.etc,
[data-step="0"] circle.sync,
[data-step="0"] g.sync {
   opacity: 0;
   transition: 0;
}
</style>;
