/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/bug.js                */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Tue Jan 20 07:25:54 2026 (serrano)                */
/*    Copyright   :  2015-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    The devil inside loop                                            */
/*=====================================================================*/
"use hopscript";

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as path from "path";
import { inriaSVG } from "../config.js";
import * as impress from "hopimpress-0.6.*.hz";

export { bug };

/*---------------------------------------------------------------------*/
/*    bug ...                                                          */
/*---------------------------------------------------------------------*/
const bug = <impress.slide title="A bug with no error">
   <div class="bug">a bug</div>
   <div class="with">with</div>
   <div class="error"><span class="no-error">no error</span></div> 
</impress.slide>;
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
bug.css = <style>
.body {
   background-color: var(--greydark);
   color: var(--background);
   text-align: center;
   padding-top: 1ex;
   font-size: 160%;
   font-weight: bold;
}

.with {
   color: var(--greylight);
}

.no-error {
   animation: blink 2s infinite;
   color: var(--red);
}
</style>;

