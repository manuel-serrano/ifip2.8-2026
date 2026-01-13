/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/hhcomp.js             */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Tue Jan 13 15:58:07 2026 (serrano)                */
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
export { hhcomp };

/*---------------------------------------------------------------------*/
/*    M ...                                                            */
/*---------------------------------------------------------------------*/
function M({}, t) {
   return <span>${t}</span>;
}

/*---------------------------------------------------------------------*/
/*    O ...                                                            */
/*---------------------------------------------------------------------*/
function O({}, t) {
   return <span class="mathsmallop">${t}</span>;
}

/*---------------------------------------------------------------------*/
/*    comp ...                                                         */
/*---------------------------------------------------------------------*/
const hhcomp = <impress.slide title="Comp compilation">
   <table>
      <tr class="op">
        <td>
           ${svg({}, circuit.and({}, "X", "Y", "Z"))}
       </td>
        <td>
           ${svg({}, circuit.and({ Y: false }, "X", "Y", "Z"))}
       </td>
      </tr>
      <tr>
         <td><m>Z</m> = <m>X</m> and <m>Y</m></td>
         <td><m>Z</m> = <m>X</m> and not <m>Y</m></td>
      </tr>
      <tr class="op">
        <td>
           ${svg({}, circuit.or({}, "X", "Y", "Z"))}
       </td>
        <td>
           ${svg({}, circuit.or({ Y: false }, "X", "Y", "Z"))}
       </td>
      <tr>
         <td><m>Z</m> = <m>X</m> or <m>Y</m></td>
         <td><m>Z</m> = <m>X</m> or not <m>Y</m></td>
      </tr>
     </tr>
   </table>
</impress.slide>
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
hhcomp.css = <style>
.body {
   text-align: center;
   font-size: 40%;
}

table {
   width: 90%;
   margin-top: 4ex;
   margin-left: auto;
   margin-right: auto;
}

table tr.op td {
   padding-top: 2ex;
}

table td {
   text-align: center;
   width: 50%;
}

svg {
   width: 80%;
   height: auto;
}

svg g.logical path {
   stroke: black;
   stroke-width: 1px;
}
</style>;
