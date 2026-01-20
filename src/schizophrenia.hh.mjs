hiphop module() {
   out S;
   
   loop {
      emit S;
      fork {
	 ;
      } par {
	 yield;
      }
   }
}
