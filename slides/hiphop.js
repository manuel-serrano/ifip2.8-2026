/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/hiphop.js             */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Thu Jan 22 14:45:47 2026                          */
/*    Last change :  Mon Feb 16 08:00:41 2026 (serrano)                */
/*    Copyright   :  2026 Manuel Serrano                               */
/*    -------------------------------------------------------------    */
/*    HipHop introduction                                              */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "hopimpress-0.6.*.hz";
import { LSTINPUTLISTING } from "../listings.js";
import { V } from "../utils.mjs";

export { hiphop };

/*---------------------------------------------------------------------*/
/*    hiphop ...                                                       */
/*---------------------------------------------------------------------*/
const hiphop = <impress.slide title="Hiphop">
   
   <div class="title"><span class="important">HipHop</span>: Esterel on the Web and IoT</div>
   
   <div class="scroll">
      <div class="codes">
        <div class="header" step="0-">
          <lstinputlisting language="hiphop" src="src/hiphop.hh.mjs" linerange="2-5"/>
        </div>
        <div class="body" step="1-">
          <lstinputlisting language="hiphop" src="src/hiphop.hh.mjs" linerange="6-28"/>
        </div>
        <div class="js" step="2">
          <lstinputlisting language="hiphop" src="src/hiphop.hh.mjs" linerange="29-35"/>
        </div>
     </div>
   </div>

   <span step="1-2"/>
</impress.slide>;

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
hiphop.css = <style>
.title {
   margin-top: 0.5ex;
   margin-bottom: 0.5ex;
}

.listings {
   font-size: 30%;
   width: 100%;
   margin-top: 0;
   margin-left: 0;
   margin-right: 0;
   padding-right: 0;
}

div.scroll {
   width: 90%;
   height: 90%;
   position: relative;
   margin-left: auto;
   margin-right: auto;
   text-align: center;
   overflow: hidden;
}

.codes {
   transition: 1s all;
   position: absolute;
   top: 0;
   left: 0;
   right: 0;
   margin: 0;
   padding: 0;
}

pre {
   margin: 0;
}

[data-step="1"] .codes {
   top: -2ex;
}

[data-step="2"] .codes {
   top: -7ex;
}
</style>
