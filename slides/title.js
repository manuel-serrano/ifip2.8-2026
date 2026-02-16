/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/title.js              */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Mon Feb 16 07:36:33 2026 (serrano)                */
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

export { title };

/*---------------------------------------------------------------------*/
/*    title ...                                                        */
/*---------------------------------------------------------------------*/
const title = <impress.slide title="title">
   <div class="title-block-authors">
     <span class="title-conf">Manuel Serrano &bull; Robby Findler</span>
   </div>
   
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
   
   <div class="title-block-location">
      <div class="title-conf">wg 2.8 - 2026</div>
   </div>
</impress.slide>

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
title.css = <style>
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
			
.title-block-authors {
   color: #0c597a;
   width: 15em;
   right: 0;
   left: 0;
   font-size: 60%;
   height: 2ex;
   margin-left: auto;
   margin-right: auto;
   text-align: center;
   top: 1ex;
   position: absolute;
}

.title-block-title {
   color: var(--greydark);
   text-align: center;
   margin-left: auto;
   margin-right: auto;
   margin-top: 1.5ex;
   font-size: 130%;
   font-weight: bold;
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
   bottom: 2ex;
   position: absolute;
}


.title-block-location div {
   display: inine-block;
   border-top: 2px solid var(--grey);
   margin-left: 8em;
   margin-right: 8em;
}
</style>;
