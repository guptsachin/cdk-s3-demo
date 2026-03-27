import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3';

export class S3ProcessorStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

 const bucket = new s3.Bucket(this, 'MyS3Bucket', {
      bucketName: 'sachin-test-s3-cdk', // must be globally unique
      versioned: true,
      removalPolicy: cdk.RemovalPolicy.DESTROY, // not for production
      autoDeleteObjects: true, // not for production
      encryption: s3.BucketEncryption.S3_MANAGED,
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
    });
  }
}


