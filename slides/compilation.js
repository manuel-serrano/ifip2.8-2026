/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/compilation.js        */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Fri Jan 16 13:57:24 2026 (serrano)                */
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
export { compilation };

/*---------------------------------------------------------------------*/
/*    M ...                                                            */
/*---------------------------------------------------------------------*/
function M(attrs, t) {
   return <span>${t}</span>;
}

/*---------------------------------------------------------------------*/
/*    O ...                                                            */
/*---------------------------------------------------------------------*/
function O(attrs, t) {
   return <span class=${attrs.class}>${t}</span>;
}

/*---------------------------------------------------------------------*/
/*    comp ...                                                         */
/*---------------------------------------------------------------------*/
const compilation = <impress.slide title="Comp compilation">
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
         <td><m>Z</m> = <m>X</m> <o class="andop">and</o> <m>Y</m></td>
         <td><m>Z</m> = <m>X</m> <o class="andop">and not</o> <m>Y</m></td>
      </tr>
      <tr class="op">
        <td>
           ${svg({}, circuit.or({}, "X", "Y", "Z"))}
       </td>
        <td>
           ${svg({}, circuit.or({ Z: false }, "X", "Y", "Z"))}
       </td>
      <tr>
         <td><m>Z</m> = <m>X</m> <o class="orop">or</o> <m>Y</m></td>
         <td><m>Z</m> = <o class="orop">not</o>(<m>X</m> <o class="orop">or</o> <m>Y</m>)</td>
      </tr>
     </tr>
      <tr class="op narrow">
        <td>
           ${svg({}, circuit.assig({width: 30}, "X", "Z"))}
       </td>
        <td>
           ${svg({}, circuit.reg({ width: 30}, "X", "Z"))}
       </td>
      <tr>
         <td><m>Z</m> = <m>X</m></td>
         <td><m>Z</m> = <o class="regop">reg</o>(<m>X</m>)</td>
      </tr>
     </tr>
   </table>
</impress.slide>
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
compilation.css = <style>
.body {
   background-color: var(--greydark);
   color: var(--background);
   text-align: center;
   font-size: 40%;
}

svg {
   background: transparent;
   border: none;
}

table {
   width: 70%;
   margin-top: 5ex;
   margin-left: auto;
   margin-right: auto;
}

table tr.op td {
   padding-top: 3ex;
}

table td {
   text-align: center;
   width: 50%;
}

svg {
   width: 60%;
   height: auto;
}

svg g.logical path,
svg g.assig path,
svg g.reg path,
svg .wire path,
svg circle {
   stroke: var(--background);
}

svg text {
   fill: var(--background);
}

span.andop {
   color: var(--red);
}

span.orop {
   color: var(--orange);
}

span.regop {
   color: var(--green);
}
</style>;
