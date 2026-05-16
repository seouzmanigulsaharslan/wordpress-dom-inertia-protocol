<?php
/**
 * Class WP_DOM_Inertia_Bridge
 * Connects the JS Core with WordPress hooks and automates asset injection.
 */

if (!defined('ABSPATH')) exit;

class WP_DOM_Inertia_Bridge {
    
    public function __construct() {
        add_action('wp_enqueue_scripts', array($this, 'inject_assets'), 999);
    }

    public function inject_assets() {
        // Enqueue Core JavaScript as close to the footer as possible
        wp_enqueue_script(
            'wp-dom-inertia-core',
            plugin_dir_url(__FILE__) . 'core.js',
            array(),
            '1.0.0',
            true
        );

        // Add standard compatibility tags for page builders
        wp_script_add_data('wp-dom-inertia-core', 'defer', true);
    }
}

new WP_DOM_Inertia_Bridge();