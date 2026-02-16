/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/esterel.js            */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Thu Jan 22 14:45:47 2026                          */
/*    Last change :  Mon Feb 16 08:08:09 2026 (serrano)                */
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

export { esterel };

/*---------------------------------------------------------------------*/
/*    esterl ...                                                       */
/*---------------------------------------------------------------------*/
const esterel = <impress.slide title="Esterel">
   
   <div class="title"><span class="important">Esterel</span></div>
   
   <ul class="center">
     <li>Created at <span class="mark">CMA</span> and <span class="mark">Inria</span> in the 80s (a French university)</li>
     <li>Industrialized in the 90s by <span class="mark">Esterel Technologies</span></li>
     <li>Used in <span class="mark">avionics</span> (Airbus 380, Rafale fighter aircraft)
     <li>Circuit designed (Intel <span class="mark">USB</span> controller)
     <li>Acquired (and killed) by <span class="mark">Ansys</span> (Synopsis)</li>
   </ul>
</impress.slide>;
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
esterel.css = <style>
ul {
   color: var(--grey);
}

li {
   margin-bottom: 0.5ex;
}

em {
   color: var(--grey);
}

span.mark {
   color: var(--greydark);
   font-weight: bold;
}
</style>;

