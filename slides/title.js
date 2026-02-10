/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/title.js              */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Tue Feb 10 16:48:58 2026 (serrano)                */
/*    Copyright   :  2015-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Talk title                                                       */
/*=====================================================================*/
"use hopscript";

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as path from "path";
import { inriaSVG } from "../config.js";
import * as impress from "@hop/hopimpress";

export { titleKubrik as title };

/*---------------------------------------------------------------------*/
/*    titleSocrates ...                                                */
/*---------------------------------------------------------------------*/
const titleSocrates = <impress.slide title="title">
   <div class="title-block-title">
     <div>I have proven <span class="one">one</span> thing:</div>
     <div class="self">
       <div>I have proven <span class="important">nothing</span></div>
     </div>
   </div>
   
   <div class="title-block-authors">
     <span class="title-conf">Manuel Serrano - Robby Findler</span>
   </div>
   
   <div class="title-block-location">
      <span class="title-conf">2026</span>
   </div>
</impress.slide>

/*---------------------------------------------------------------------*/
/*    titleKubrik ...                                                  */
/*---------------------------------------------------------------------*/
const titleKubrik = <impress.slide title="title">
   <div class="title-block-title">
   <div class="poster">Dr. Strangeproof</div>
     <div class="self poster">
   <div>Or:</div>
   <div>How</div>
   <div>I Learned</div>
   <div>To</div>
   <div>Stop</div>
   <div>Worrying</div>
   <div>And</div>
   <div>Love</div>
<div>Testing</div>
     </div>
   </div>
   
   <div class="title-block-authors">
   <span class="title-conf">Manuel Serrano &bull; Robby Findler</span>
   </div>
   
   <div class="title-block-location">
      <span class="title-conf">2026</span>
   </div>
</impress.slide>

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
titleKubrik.css = <style>
.body {
   color: var(--grey);
   background-color: var(--background);
   position: absolute;
}

.poster {
   color: #fa3748;
}

.one {
   color: var(--grey);
}

.self {
   font-size: 50%;
   line-height: 80%;
}
			
.title-block-title {
   color: var(--greydark);
   text-align: center;
   margin-left: auto;
   margin-right: auto;
   margin-top: 0.5ex;
   font-size: 130%;
   font-weight: bold;
}

.title-block-authors {
   color: #0c597a;
   border-top: 2px solid var(--grey);
   width: 15em;
   right: 0;
   left: 0;
   font-size: 50%;
   height: 2ex;
   margin-left: auto;
   margin-right: auto;
   text-align: center;
   bottom: 3.5ex;
   position: absolute;
}

.title-block-location .title-conf {
   color: #555555;
}

.title-block-location {
   color: var(--grey);
   bottom: 0;
   right: 0;
   font-size: 50%;
   width: 100%;
   height: 1ex;
   margin-left: auto;
   margin-right: auto;
   text-align: center;
   bottom: 2.5ex;
   position: absolute;
}
</style>;

//titleKubrik.css = titleSocrates.css = css;
