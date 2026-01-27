/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/testing.js            */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Tue Jan 27 09:52:04 2026 (serrano)                */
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

export { testing };

/*---------------------------------------------------------------------*/
/*    testing ...                                                      */
/*---------------------------------------------------------------------*/
const testing = <impress.slide title="Testing">
   <div class="title">Implementation(<span class="important">s</span>)</div>
   
   <ul class="center">
     <li step="1-">2 HipHop compilers <span class="paren">(loop unrolling, reincarnation)</span></li>
     <li step="2-">QuickCheck-like for HipHop<sup>*</sup></li>
     <li step="3-">testing 5 systems</li>
   </ul>
   <div class="footnote" step="2-"><sup>*</sup>thanks to Koen Classen</div>
</impress.slide>;
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
testing.css = <style>
.title {
   margin-bottom: 2ex;
}

.paren {
   color: var(--grey);
}

li {
   margin-bottom: 1ex;
}
</style>;

