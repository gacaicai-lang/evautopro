<?php
/**
 * Plugin Name: GrandCoatings Staging Safety Gate
 * Description: Blocks external side effects and indexing during isolated staging recovery.
 * Version: 0.1.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Require two independent, explicit staging signals.
 *
 * The plugin is intentionally inert when copied to production by mistake.
 */
function gc_staging_safety_is_enabled() {
	return defined( 'GC_STAGING_SAFETY_ENABLED' )
		&& true === GC_STAGING_SAFETY_ENABLED
		&& function_exists( 'wp_get_environment_type' )
		&& 'staging' === wp_get_environment_type();
}

if ( ! gc_staging_safety_is_enabled() ) {
	return;
}

// These constants are read later in the WordPress request lifecycle. They
// provide a second layer around the hooks below during the initial restore.
if ( ! defined( 'DISABLE_WP_CRON' ) ) {
	define( 'DISABLE_WP_CRON', true );
}
if ( ! defined( 'AUTOMATIC_UPDATER_DISABLED' ) ) {
	define( 'AUTOMATIC_UPDATER_DISABLED', true );
}
if (
	! defined( 'DISALLOW_FILE_MODS' )
	&& ! ( defined( 'GC_STAGING_ALLOW_FILE_MODS' ) && true === GC_STAGING_ALLOW_FILE_MODS )
) {
	define( 'DISALLOW_FILE_MODS', true );
}

/**
 * Fail every wp_mail() call before PHPMailer or an SMTP plugin can send it.
 *
 * Returning false is deliberate: callers must not interpret a blocked mail as
 * successfully delivered.
 */
function gc_staging_safety_block_mail( $return, $atts ) {
	unset( $return, $atts );
	return false;
}
add_filter( 'pre_wp_mail', 'gc_staging_safety_block_mail', PHP_INT_MAX, 2 );

/**
 * Parse an optional, comma-separated exact-host allowlist.
 */
function gc_staging_safety_allowed_http_hosts() {
	if ( ! defined( 'GC_STAGING_ALLOWED_HTTP_HOSTS' ) ) {
		return array();
	}

	$hosts = array_map( 'trim', explode( ',', strtolower( (string) GC_STAGING_ALLOWED_HTTP_HOSTS ) ) );
	return array_values( array_filter( array_unique( $hosts ) ) );
}

/**
 * Block WordPress HTTP API traffic unless its hostname is explicitly allowed.
 *
 * The error contains only the hostname, never a full URL that could include a
 * token or personal data. Raw cURL calls are outside this hook and must still
 * be checked separately before staging is exposed.
 */
function gc_staging_safety_block_http( $preempt, $parsed_args, $url ) {
	unset( $parsed_args );

	$host = strtolower( (string) wp_parse_url( $url, PHP_URL_HOST ) );
	if ( $host && in_array( $host, gc_staging_safety_allowed_http_hosts(), true ) ) {
		return $preempt;
	}

	return new WP_Error(
		'gc_staging_http_blocked',
		'Outbound HTTP is blocked by the GrandCoatings staging safety gate.',
		array( 'host' => $host ?: 'invalid' )
	);
}
add_filter( 'pre_http_request', 'gc_staging_safety_block_http', PHP_INT_MAX, 3 );

/** Force WordPress and compatible SEO plugins to treat the site as private. */
function gc_staging_safety_blog_public() {
	return 0;
}
add_filter( 'pre_option_blog_public', 'gc_staging_safety_blog_public', PHP_INT_MAX );

/** Add explicit per-page robot directives. */
function gc_staging_safety_robots( $robots ) {
	unset( $robots['index'], $robots['follow'] );
	$robots['noindex']   = true;
	$robots['nofollow']  = true;
	$robots['noarchive'] = true;
	return $robots;
}
add_filter( 'wp_robots', 'gc_staging_safety_robots', PHP_INT_MAX );

/** Replace the virtual robots.txt response with a complete crawl block. */
function gc_staging_safety_robots_txt( $output, $public ) {
	unset( $output, $public );
	return "User-agent: *\nDisallow: /\n";
}
add_filter( 'robots_txt', 'gc_staging_safety_robots_txt', PHP_INT_MAX, 2 );

/** Add defense-in-depth headers even when a template omits wp_robots(). */
function gc_staging_safety_headers( $headers ) {
	$headers['X-Robots-Tag'] = 'noindex, nofollow, noarchive';
	$headers['Cache-Control'] = 'private, no-store, max-age=0';
	return $headers;
}
add_filter( 'wp_headers', 'gc_staging_safety_headers', PHP_INT_MAX );

/** Keep the isolation state visible to every administrator. */
function gc_staging_safety_admin_notice() {
	echo '<div class="notice notice-error"><p><strong>GrandCoatings staging safety is active:</strong> email, outbound HTTP, automatic updates, cron and indexing are blocked.</p></div>';
}
add_action( 'admin_notices', 'gc_staging_safety_admin_notice' );
