/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/model.js              */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Thu Jan 22 14:45:47 2026                          */
/*    Last change :  Thu Feb  5 09:25:09 2026 (serrano)                */
/*    Copyright   :  2026 Manuel Serrano                               */
/*    -------------------------------------------------------------    */
/*    Programming Model                                                */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "hopimpress-0.6.*.hz";
import { LSTINPUTLISTING } from "../listings.js";
import { V } from "../utils.mjs";

export { model };

/*---------------------------------------------------------------------*/
/*    model ...                                                        */
/*---------------------------------------------------------------------*/
const model = <impress.slide title="Programmig Model">
   
   <div class="title"><span class="important">Esterel</span> Programming Model</div>
   
   <ul class="center">
     <li step="1-">Executed step-by-step (<em>instants</em> or <em>reactions</em>)</li>
     <li step="2-">Multiple threads (fork/join)</li>
     <li step="3-">Instantanenous communications via (valued) signals</li>
     <li step="4-">Infinite but <span class="important">non-instantaneous</span> loops</li>
     <li step="5-">Rich control flow operators (escape, abortion, suspension, ...)</li>
   </ul>
</impress.slide>;
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
model.css = <style>
li {
   margin-bottom: 0.5ex;
}

em {
   color: var(--grey);
}
</style>;

