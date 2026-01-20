/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/proof.js              */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Fri Jan 16 13:41:49 2026 (serrano)                */
/*    Copyright   :  2015-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    The proof inside loop                                            */
/*=====================================================================*/
"use hopscript";

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as path from "path";
import { inriaSVG } from "../config.js";
import * as impress from "hopimpress-0.6.*.hz";

export { proof };

/*---------------------------------------------------------------------*/
/*    proof ...                                                        */
/*---------------------------------------------------------------------*/
const proof = <impress.slide title="Proof inside loop">
   <div class="container" step="0-1">
   <embed src=${`${__dirname}/../pdf/rieg-2025.pdf`} type="application/pdf"/>
   </div>
</impress.slide>;
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
proof.css = <style>
.body {
   text-align: center;
}

div.container {
   width: 90%;
   text-align: center;
   margin-left: auto;
   margin-right: auto;
   margin-top: 1ex;
}

embed {
   width: 100%;
   height: 20ex;
}

</style>;

