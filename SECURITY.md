# Security policy

## Supported versions

The `master` branch and the rolling `latest` GitHub Release are supported. Security fixes are applied to the default branch first.

## Reporting a vulnerability

Do not disclose security vulnerabilities in public GitHub issues.

Please report privately through GitHub's private security advisory workflow for
this repository when available, or contact the maintainer through the channels
listed on <https://github.com/hieudoanm>.

Include reproduction steps, affected versions or commits, platform details, and
any relevant logs with secrets and personal data removed.

## Security posture

- Garmin credentials, API keys and device keys are never committed; local
  signing keys (`*.pem`, developer keys) are gitignored and must stay so.
- Connect IQ apps run on-device with the permissions declared in their
  manifests — permission additions need explicit justification.
- No telemetry or unexpected network access from watch faces or data fields.

## Sensitive areas

Extra review is required for changes involving:

- communications APIs (network requests from the device);
- positioning/sensor data collection and storage;
- signing and packaging of `.iq` artifacts;
- Monkey C compiler toolchain dependency updates.
