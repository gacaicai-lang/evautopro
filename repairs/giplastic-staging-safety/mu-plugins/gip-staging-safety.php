<?php
/**
 * Plugin Name: GI Plastic Staging Safety Gate
 * Description: Blocks external side effects and indexing during an isolated GI Plastic staging restore.
 * Version: 0.1.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Require two independent, explicit staging signals. */
function gip_staging_safety_is_enabled() {
	return defined( 'GIP_STAGING_SAFETY_ENABLED' )
		&& true === GIP_STAGING_SAFETY_ENABLED
		&& function_exists( 'wp_get_environment_type' )
		&& 'staging' === wp_get_environment_type();
}

// The candidate is deliberately inert if it is copied to production by mistake.
if ( ! gip_staging_safety_is_enabled() ) {
	return;
}

if ( ! defined( 'DISABLE_WP_CRON' ) ) {
	define( 'DISABLE_WP_CRON', true );
}
if ( ! defined( 'AUTOMATIC_UPDATER_DISABLED' ) ) {
	define( 'AUTOMATIC_UPDATER_DISABLED', true );
}
if (
	! defined( 'DISALLOW_FILE_MODS' )
	&& ! ( defined( 'GIP_STAGING_ALLOW_FILE_MODS' ) && true === GIP_STAGING_ALLOW_FILE_MODS )
) {
	define( 'DISALLOW_FILE_MODS', true );
}

/** Fail before PHPMailer or an SMTP plugin can deliver a message. */
function gip_staging_safety_block_mail( $return, $atts ) {
	unset( $return, $atts );
	return false;
}
add_filter( 'pre_wp_mail', 'gip_staging_safety_block_mail', PHP_INT_MAX, 2 );

/** Parse an optional comma-separated exact-host allowlist. */
function gip_staging_safety_allowed_http_hosts() {
	if ( ! defined( 'GIP_STAGING_ALLOWED_HTTP_HOSTS' ) ) {
		return array();
	}

	$hosts = array_map( 'trim', explode( ',', strtolower( (string) GIP_STAGING_ALLOWED_HTTP_HOSTS ) ) );
	return array_values( array_filter( array_unique( $hosts ) ) );
}

/** Block WordPress HTTP API traffic unless its hostname is explicitly allowed. */
function gip_staging_safety_block_http( $preempt, $parsed_args, $url ) {
	unset( $parsed_args );

	$host = strtolower( (string) wp_parse_url( $url, PHP_URL_HOST ) );
	if ( $host && in_array( $host, gip_staging_safety_allowed_http_hosts(), true ) ) {
		return $preempt;
	}

	return new WP_Error(
		'gip_staging_http_blocked',
		'Outbound HTTP is blocked by the GI Plastic staging safety gate.',
		array( 'host' => $host ?: 'invalid' )
	);
}
add_filter( 'pre_http_request', 'gip_staging_safety_block_http', PHP_INT_MAX, 3 );

/** Force WordPress and compatible SEO plugins to treat staging as private. */
function gip_staging_safety_blog_public() {
	return 0;
}
add_filter( 'pre_option_blog_public', 'gip_staging_safety_blog_public', PHP_INT_MAX );

function gip_staging_safety_robots( $robots ) {
	unset( $robots['index'], $robots['follow'] );
	$robots['noindex']   = true;
	$robots['nofollow']  = true;
	$robots['noarchive'] = true;
	return $robots;
}
add_filter( 'wp_robots', 'gip_staging_safety_robots', PHP_INT_MAX );

function gip_staging_safety_robots_txt( $output, $public ) {
	unset( $output, $public );
	return "User-agent: *\nDisallow: /\n";
}
add_filter( 'robots_txt', 'gip_staging_safety_robots_txt', PHP_INT_MAX, 2 );

function gip_staging_safety_headers( $headers ) {
	$headers['X-Robots-Tag'] = 'noindex, nofollow, noarchive';
	$headers['Cache-Control'] = 'private, no-store, max-age=0';
	return $headers;
}
add_filter( 'wp_headers', 'gip_staging_safety_headers', PHP_INT_MAX );

function gip_staging_safety_admin_notice() {
	echo '<div class="notice notice-error"><p><strong>GI Plastic staging safety is active:</strong> email, outbound HTTP, automatic updates, cron and indexing are blocked.</p></div>';
}
add_action( 'admin_notices', 'gip_staging_safety_admin_notice' );
