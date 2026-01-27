/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/prog.js               */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Tue Jan 27 10:44:56 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Prog                                                            */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "@hop/hopimpress";
import * as circuit from "@hop/hiphop/doc/circuit/circuit.mjs";
import { svg } from "@hop/hiphop/doc/circuit/svg.mjs";
import { MOVER, MN, MO } from "../semantics.mjs";
export { prog };

/*---------------------------------------------------------------------*/
/*    prog ...                                                         */
/*---------------------------------------------------------------------*/
const prog = <impress.slide title="Prog">
   <div class="terse"><span class="yield"><math><mover class="hat"><mn>1</mn><mo>^</mo></mover></math>...</span></div>
   <div class="svgcontainer">
     ${svg({}, circuit.prog({ id: "prog", box: true }, "P"))}
   </div>
</impress.slide>

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
prog.css = <style>
.terse {
   font-size: 70%;
   margin-left: auto;
   margin-right: auto;
   margin-bottom: 2ex;
   margin-top: 0.5ex;
   text-align: center;
}

div.svgcontainer {
   width: 50%;
   transition: 1s all;
}
</style>;
