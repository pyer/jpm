package ab.jpm;

import ab.jpm.http.HttpHeader;
import ab.jpm.http.HttpMethod;
import ab.jpm.server.Request;
import ab.jpm.server.Response;
import ab.jpm.util.BufferUtil;
import ab.jpm.util.Callback;

/*
import java.io.BufferedInputStream;
import java.io.FileInputStream;
import java.io.IOException;
*/
//import java.io.PrintWriter;

import java.nio.ByteBuffer;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;


public class DataHandler extends ab.jpm.server.Handler.Abstract
{
    private static final Logger LOG = LoggerFactory.getLogger(DataHandler.class);

    public DataHandler()
    {
    }

    @Override
    public boolean handle(Request request, Response response, Callback callback) throws Exception
    {
        String uri = request.getHttpURI().getPath();
        LOG.info(uri);
        String query = request.getHttpURI().getQuery();
        LOG.info(query);

        String contentType = "text/plain; charset=utf-8";
        String content = "";

        //if (!HttpMethod.GET.is(request.getMethod()) && !HttpMethod.HEAD.is(request.getMethod())) {
        if (!HttpMethod.GET.is(request.getMethod())) {
            // try another handler
            return false;
        }

        if (uri.equals("/data")) {
          LOG.info(uri);
          contentType = "application/json";
          //content = "{\"version\": \"1.0\"}";
          content = getContent(query);
          response.setStatus(200);
        } else {
          // try another handler
          return false;
        }

        /*
        } else if (uri.startsWith("/projects")) {
          contentType = "application/json");
          Projects projects = new Projects(out);
          response.setStatus(projects.list());
        } else if (uri.startsWith("/settings")) {
          contentType = "application/json");
          Settings settings = new Settings(out);
          response.setStatus(settings.list());
        } else if (uri.startsWith("/api/")) {
          contentType = "application/json");
          Data api = new Data(uri);
          response.setStatus(api.status(out));
        } else {
          // String mime = "application/octet-stream";
          if (uri.endsWith(".css")) {
            contentType = "text/css");
          } else if (uri.endsWith(".png")) {
            contentType = "image/png");
          } else if (uri.endsWith(".js")) {
            contentType = "application/javascript");
          } else {
            contentType = "application/octet-stream");
          }
          response.setStatus(serveFile(uri, out));
        }
        */
        response.getHeaders().put(HttpHeader.CONTENT_TYPE, contentType);
        response.write(true, ByteBuffer.wrap(content.getBytes()), callback);
        callback.succeeded();
        return true;
    }

    String getContent( String query )
    {
        return "{\"platform\": \"DEV\"}";
    }
}

/*
package ab.jpm;

import java.io.BufferedInputStream;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.PrintWriter;

public class Data
{
    private String request;

    public Data(String uri) {
      request = uri.substring(5);
    }

    public int status(PrintWriter out) {
      out.print(request);
      return 200;
    }

}
*/
