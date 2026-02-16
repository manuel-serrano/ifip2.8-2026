/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/conclusion.js         */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Mon Feb 16 08:58:32 2026 (serrano)                */
/*    Copyright   :  2015-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Sealed Classes objectives                                        */
/*=====================================================================*/
"use hopscript";

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "@hop/hopimpress";

export { conclusion };

/*---------------------------------------------------------------------*/
/*    conclusion ...                                                   */
/*---------------------------------------------------------------------*/
const conclusion = <impress.slide title="conclusion">
   <div class="title">Future plans</div>
   <ul class="center">
     <li>Revise the proof with the new <span class="important">fork</span> compilation</li>
     <li>Accomodate loop <span class="important">unrolling</span> in the Rock proof</li>
     <li>Proving <span class="important">reincarnation</span> indexes</li>
   </ul>
</impress.slide>

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
conclusion.css = <style>
tt {
   font-family: CourierMono;
   font-weight: bold;
   font-size: 95%;
}

.title {
   margin-top: 1ex;
}

.rest {
   font-style: italic;
   font-size: 50%;
   color: var(--greydark);
   margin-bottom: 4ex;
}

.important {
   color: var(--orange);
   font-weight: bold;
}

ul {
   margin-top: 3ex;
}
</style>;

