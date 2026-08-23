<?php
/**
 * Plugin Name: SeaJoySourcing Staging Safety Gate
 * Description: Blocks external side effects and indexing during an isolated SeaJoySourcing restore.
 * Version: 0.1.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function sjs_staging_safety_is_enabled() {
	return defined( 'SJS_STAGING_SAFETY_ENABLED' )
		&& true === SJS_STAGING_SAFETY_ENABLED
		&& function_exists( 'wp_get_environment_type' )
		&& 'staging' === wp_get_environment_type();
}

if ( ! sjs_staging_safety_is_enabled() ) {
	return;
}

if ( ! defined( 'DISABLE_WP_CRON' ) ) {
	define( 'DISABLE_WP_CRON', true );
}
if ( ! defined( 'AUTOMATIC_UPDATER_DISABLED' ) ) {
	define( 'AUTOMATIC_UPDATER_DISABLED', true );
}
if ( ! defined( 'DISALLOW_FILE_MODS' ) ) {
	define( 'DISALLOW_FILE_MODS', true );
}

function sjs_staging_safety_block_mail( $return, $atts ) {
	unset( $return, $atts );
	return false;
}
add_filter( 'pre_wp_mail', 'sjs_staging_safety_block_mail', PHP_INT_MAX, 2 );

function sjs_staging_safety_block_http( $preempt, $parsed_args, $url ) {
	unset( $preempt, $parsed_args );
	$host = strtolower( (string) wp_parse_url( $url, PHP_URL_HOST ) );
	return new WP_Error(
		'sjs_staging_http_blocked',
		'Outbound HTTP is blocked by the SeaJoySourcing staging safety gate.',
		array( 'host' => $host ?: 'invalid' )
	);
}
add_filter( 'pre_http_request', 'sjs_staging_safety_block_http', PHP_INT_MAX, 3 );

function sjs_staging_safety_blog_public() {
	return 0;
}
add_filter( 'pre_option_blog_public', 'sjs_staging_safety_blog_public', PHP_INT_MAX );

function sjs_staging_safety_robots( $robots ) {
	unset( $robots['index'], $robots['follow'] );
	$robots['noindex']   = true;
	$robots['nofollow']  = true;
	$robots['noarchive'] = true;
	return $robots;
}
add_filter( 'wp_robots', 'sjs_staging_safety_robots', PHP_INT_MAX );

function sjs_staging_safety_robots_txt( $output, $public ) {
	unset( $output, $public );
	return "User-agent: *\nDisallow: /\n";
}
add_filter( 'robots_txt', 'sjs_staging_safety_robots_txt', PHP_INT_MAX, 2 );

function sjs_staging_safety_headers( $headers ) {
	$headers['X-Robots-Tag'] = 'noindex, nofollow, noarchive';
	$headers['Cache-Control'] = 'private, no-store, max-age=0';
	return $headers;
}
add_filter( 'wp_headers', 'sjs_staging_safety_headers', PHP_INT_MAX );

function sjs_staging_safety_admin_notice() {
	echo '<div class="notice notice-error"><p><strong>SeaJoySourcing staging safety is active:</strong> email, outbound HTTP, cron, automatic updates, file modifications and indexing are blocked.</p></div>';
}
add_action( 'admin_notices', 'sjs_staging_safety_admin_notice' );
