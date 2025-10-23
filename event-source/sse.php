<?php 
    header('Content-Type: text/event-stream');
    header('Cache-Control: no-cache');
    header('Connection: keep-alive');


    echo "data: The time is " . date('H:i:s') . "\n\n";
    flush();
    sleep(1);



/*
    echo "data: regular thing\n\n";
    flush();
*/
;?>