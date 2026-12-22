<?php
// Visit /clear-cache to make this browser forget the cached copy of the site, then land on the home page.
declare(strict_types=1);
header('Clear-Site-Data: "cache"');
header('Cache-Control: no-store, max-age=0');
header('X-Robots-Tag: noindex, nofollow');
header('Location: /', true, 302);
exit;
