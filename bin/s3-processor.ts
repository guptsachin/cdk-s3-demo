#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { S3ProcessorStack } from '../lib/s3-processor-stack';

const app = new cdk.App();
new S3ProcessorStack(app, 'S3ProcessorStack', {

  env: { account: '815224616152', region: 'us-east-1' },

});
