import {
  DocumentHeadTags,
  DocumentHeadTagsProps,
  documentGetInitialProps,
} from '@mui/material-nextjs/v16-pagesRouter';
// eslint-disable-next-line @next/next/no-document-import-in-page
import Document, {
  DocumentContext,
  DocumentProps,
  Head,
  Html,
  Main,
  NextScript,
} from 'next/document';

class MyDocument extends Document<DocumentProps & DocumentHeadTagsProps> {
  static getInitialProps = (ctx: DocumentContext) =>
    documentGetInitialProps(ctx);

  render(): React.JSX.Element {
    return (
      <Html lang="en" suppressHydrationWarning>
        <Head>
          <DocumentHeadTags {...this.props} />
        </Head>
        <body className="bg-white dark:bg-black text-gray-900 dark:text-white">
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
