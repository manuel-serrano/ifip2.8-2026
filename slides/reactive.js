/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/reactive.js           */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Tue Jan 27 10:15:21 2026 (serrano)                */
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

export { reactive };

/*---------------------------------------------------------------------*/
/*    reactive ...                                                     */
/*---------------------------------------------------------------------*/
const reactive = <impress.slide title="Reactive Programming">
   <div class="title">Reactive Programming</div>
   
   <ul class="center">
     <li step="1-">Created in the 80s</li>
     <li step="2-">Synchronous hypothesis</li>
     <li step="3-">Deterministic/Concurrent</li>
     <li step="4-">Two dual models (data flow = Lustre, control flow = Esterel)</li>
   </ul>
</impress.slide>;
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
reactive.css = <style>
li {
   margin-bottom: 1ex;
}
</style>;

