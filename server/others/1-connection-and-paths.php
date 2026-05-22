<?php

	if ($_SERVER['HTTP_HOST'] == 'localhost') {
			#Local Host
			$live_server = false;
			$host = "localhost";
			$user = "root";
			$password = "";
			$dbname = "unified_mm";
			$mainDomain = "http://localhost/myProjects/react/UnifiedMoneyMino";
			$redirectPath = "http://localhost:3000/#";//for login email verification
			$pdfOrImagePath = "http://localhost/myProjects/react/UnifiedMoneyMino/public/img";
			$DIRECT_ACCESS_PAGE = (@$DIRECT_ACCESS_PAGE ? $DIRECT_ACCESS_PAGE : 'true');
	} else {
			//Client Server
			$live_server = true;
			$host = "localhost";
			$user = "unifiedm_app_user";
			$password = "dVJyGpQ*beh2";
			$dbname = "unifiedm_app";
			$mainDomain = "https://app.unifiedmoneyminds.com";
			$redirectPath = $mainDomain."/#";//for login email verification
			$pdfOrImagePath = $mainDomain.'/img';
			$DIRECT_ACCESS_PAGE = (@$DIRECT_ACCESS_PAGE ? $DIRECT_ACCESS_PAGE : 'false');

			//Innotech Cloud Server
			// $live_server = true;
			// $host = "localhost";
			// $user = "innomxhs_umm_user";
			// $password = "dVJyGpQ*beh2";
			// $dbname = "innomxhs_umm";
			// $mainDomain = "https://app.unifiedmoneyminds.com";
			// $redirectPath = $mainDomain."/#";//for login email verification
			// $pdfOrImagePath = $mainDomain.'/img';
			// $DIRECT_ACCESS_PAGE = (@$DIRECT_ACCESS_PAGE ? $DIRECT_ACCESS_PAGE : 'false');


	} //End if condition
	
	$public = $live_server ? "" : "/public";
	$domainPath = $mainDomain."/server";
	$registerPagePath = $redirectPath.'/register';
	$clientDomainForLink = $mainDomain.$public."/w";
	$emailImagePath = "https://app.unifiedmoneyminds.com";


	if(!isset($_SERVER['HTTP_REFERER']) AND $DIRECT_ACCESS_PAGE != 'true'){
		header($_SERVER["SERVER_PROTOCOL"] . " 404 Not Found");
		exit;
	}//End if condition  
	
	//Set DSN and PDO instance
	$dsn = "mysql:host=".$host.";dbname=".$dbname;
	$pdo = new PDO($dsn,$user,$password);
	$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
	$pdo->setAttribute( PDO::ATTR_ERRMODE, PDO::ERRMODE_SILENT);
	

	#cPanel Credentials for cPanel Api(s)
	$server_username = "unifiedmoneymind";
	$server_password = "X#(t2hz61I3NrS";
	$server_ip = "173.198.208.123";
	$server_port = "2083";
	//$cronJobToken = "JT8ROPA3BOJ8P2FTTIIPVC0M6MY4Y78Z";
	// mb_internal_encoding('UTF-8');
	// mb_http_output('UTF-8');

	//Tables name
	$users_table = "umm_users";

	// -- User Management Tables
	$users_role_table = "umm_users_role";
	$users_permission_table = "umm_users_permission";
	$users_status_table = "umm_users_status";

	// -- Ticket
	$ticket_generation_table = "umm_ticket_generation";
	$ticket_conversation_table = "umm_ticket_conversation";

	// -- Dropdown Tables
	$dropdown_country_list_table = "umm_dropdown_country_list";
	$dropdown_board_list_table = "umm_dropdown_board_list";
	$dropdown_payment_method_list_table = "umm_dropdown_payment_method_list";

	$general_users_table = "umm_general_users";
	$gift_table = "umm_gift";
	$gift_total_amount_table = "umm_gift_total_amount";


?>