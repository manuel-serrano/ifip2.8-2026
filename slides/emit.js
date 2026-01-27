/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/emit.js               */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Tue Jan 27 08:46:06 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    EMIT                                                             */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "@hop/hopimpress";
import * as circuit from "@hop/hiphop/doc/circuit/circuit.mjs";
import { S_EMIT } from "../semantics.mjs";
import { svg } from "@hop/hiphop/doc/circuit/svg.mjs";
import { V } from "../utils.mjs";
export { emit };

/*---------------------------------------------------------------------*/
/*    emit ...                                                         */
/*---------------------------------------------------------------------*/
const emit = <impress.slide title="Emit">
   <div class="terse">!<v class="var emit" id="s"/></div>
   <table>
     <tr>
       <td class="rule s_emit">
         <S_EMIT/>
       </td>
       <td class="circuit" rowspan="2">
         <div class="svgcontainer" step="1-2">
            ${svg({}, circuit.emit({ box: true }))}
         </div>
       </td>
     </tr>
     <tr><td>&nbsp;</td></tr>
   </table>
</impress.slide>
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
emit.css = <style>
.terse {
   font-size: 70%;
   margin-left: auto;
   margin-right: auto;
   text-align: center;
}

div.svgcontainer {
   width: 60%;
   transition: 1s all;
}

svg .susp, svg .kill, svg .k2, svg .etc {
   opacity: 0.3;
}

table {
   width: 100%;
   padding: 0.2em;
}

td.rule {
   font-size: 40%;
   width: 30%;
   text-align: left;
   vertical-align: top;
   height: 6ex;
}

td.circuit {
   padding-right: 0.2em;
   text-align: right;
}

td.rule {
   border: 4px solid transparent;
}

[data-step="2"] td.s_emit {
   border-color: var(--s-rule-color);
}

[data-step="2"] svg .go path,
[data-step="2"] svg .s path,
[data-step="2"] svg .k0 path {
   transition: 1s all;
   stroke-width: var(--active-stroke-width);
   stroke: var(--s-rule-color);
}

[data-step="2"] svg circle.s {
   fill: var(--s-rule-color);
}

[data-step="2"] svg text.go,
[data-step="2"] svg text.k0,
[data-step="2"] svg text.s {
   fill: var(--s-rule-color);
}

[data-step="2"] math .sup,
[data-step="2"] math .s {
   color: var(--s-rule-color);
}

</style>;
