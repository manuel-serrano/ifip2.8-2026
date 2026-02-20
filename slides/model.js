/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/model.js              */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Thu Jan 22 14:45:47 2026                          */
/*    Last change :  Fri Feb 20 09:08:04 2026 (serrano)                */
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
     <li stepx="1-">Executed step-by-step (<em>instants</em> or <em>reactions</em>)</li>
     <li stepx="2-">Infinite loops (<span class="important">one</span> iteration per <em>instant</em>)</li>
     <li stepx="3-">Multiple synchronized threads (fork/join)</li>
     <li stepx="4-">Instantanenous communications via (valued) signals</li>
     <li stepx="5-">Rich control flow operators (escape, abortion, suspension, ...)</li>
   </ul>
   <span step="1-5"/>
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


li:before, li:after {
   visibility: hidden;
}

[data-step="5"] ul li[stepx="1-"]:before,
[data-step="5"] ul li[stepx="1-"]:after,
[data-step="4"] ul li[stepx="1-"]:before,
[data-step="4"] ul li[stepx="1-"]:after,
[data-step="3"] ul li[stepx="1-"]:before,
[data-step="3"] ul li[stepx="1-"]:after,
[data-step="2"] ul li[stepx="1-"]:before,
[data-step="2"] ul li[stepx="1-"]:after,
[data-step="1"] ul li[stepx="1-"]:before,
[data-step="1"] ul li[stepx="1-"]:after {
   visibility: visible;
}

[data-step="5"] ul li[stepx="2-"]:before,
[data-step="5"] ul li[stepx="2-"]:after,
[data-step="4"] ul li[stepx="2-"]:before,
[data-step="4"] ul li[stepx="2-"]:after,
[data-step="3"] ul li[stepx="2-"]:before,
[data-step="3"] ul li[stepx="2-"]:after,
[data-step="2"] ul li[stepx="2-"]:before,
[data-step="2"] ul li[stepx="2-"]:after {
   visibility: visible;
}

[data-step="5"] ul li[stepx="3-"]:before,
[data-step="5"] ul li[stepx="3-"]:after,
[data-step="4"] ul li[stepx="3-"]:before,
[data-step="4"] ul li[stepx="3-"]:after,
[data-step="3"] ul li[stepx="3-"]:before,
[data-step="3"] ul li[stepx="3-"]:after {
   visibility: visible;
}

[data-step="5"] ul li[stepx="4-"]:before,
[data-step="5"] ul li[stepx="4-"]:after,
[data-step="4"] ul li[stepx="4-"]:before,
[data-step="4"] ul li[stepx="4-"]:after {
   visibility: visible;
}

[data-step="5"] ul li[stepx="5-"]:before,
[data-step="5"] ul li[stepx="5-"]:after {
   visibility: visible;
}
</style>;

