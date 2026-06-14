"use client";

export function AdSlot({ width = "300", height = "250" }: { width?: string, height?: string }) {
  const adHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>body { margin: 0; padding: 0; background: transparent; display: flex; justify-content: center; align-items: center; height: 100vh; overflow: hidden; }</style>
      </head>
      <body>
        <script type="text/javascript">
          atOptions = {
            'key' : 'b6b383abc48d3bad9f8cd9255b5ff0b7',
            'format' : 'iframe',
            'height' : 250,
            'width' : 300,
            'params' : {}
          };
        </script>
        <script type="text/javascript" src="https://www.highperformanceformat.com/b6b383abc48d3bad9f8cd9255b5ff0b7/invoke.js"></script>
      </body>
    </html>
  `;

  return (
    <div className="flex items-center justify-center my-4 overflow-hidden relative rounded-2xl bg-muted/20 border border-border/50">
      <iframe
        srcDoc={adHtml}
        width={width}
        height={height}
        frameBorder="0"
        scrolling="no"
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        className="max-w-full"
        style={{ width: `${width}px`, height: `${height}px` }}
      />
    </div>
  );
}
