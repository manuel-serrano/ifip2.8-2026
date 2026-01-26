/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/cure.js               */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Mon Jan 26 10:33:38 2026 (serrano)                */
/*    Copyright   :  2015-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    The cure inside loop                                             */
/*=====================================================================*/
"use hopscript";

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as path from "path";
import { inriaSVG } from "../config.js";
import * as impress from "hopimpress-0.6.*.hz";
import { V } from "../utils.mjs";

export { cure };

/*---------------------------------------------------------------------*/
/*    cure ...                                                         */
/*---------------------------------------------------------------------*/
const cure = <impress.slide title="Curing Loops">
   <div class="title">Curing Loops</div>
   
   <ul class="center">
     <li step="1-"><span class="terse">(<v id="p"/>)* &equiv; (<v id="p"/>; <v id="p"/>)*</span></li>
     <li step="2-">Re-incarnation indexes [Berry 2002]</li>
     <li step="3">Extension of the core language [Tardieu 2004]</li>
   </ul>
</impress.slide>;
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
cure.css = <style>
li {
   margin-bottom: 1ex;
}
</style>;

