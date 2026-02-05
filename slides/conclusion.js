/*=====================================================================*/
/*    serrano/diffusion/talk/oopsla25/slides/conclusion.js             */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Thu Oct  2 12:28:35 2025 (serrano)                */
/*    Copyright   :  2015-25 Manuel Serrano                            */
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
   <div class="title"><span class="important">FST</span> conclusion</div>
   <div class="center rest">or ... what you will find in the paper</div>
   <ul class="center">
     <li>Efficient <tt>fast_flonump</tt></li>
     <li>4 &micro;-archictures &times; 2 compilers</li>
     <li>1-tag variant</li>
     <li>32-bit variant</li>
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
   margin-bottom: 0.5ex;
}

.rest {
   font-style: italic;
   font-size: 50%;
   color: var(--greydark);
   margin-bottom: 4ex;
}
   
</style>;

